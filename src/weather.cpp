#include "weather.h"

int sunsetTime                   = -1;
float rain1h                     = 0.0f;
float rain24h                    = 0.0f;
float rainForecast               = 0.0f;
float calculatedRain             = 0.0f;
bool weatherApiError             = true;  // Assume error until first successful fetch
float weatherTemp                = 0.0f;
float weatherTempMax             = 0.0f;
float weatherTempMin             = 0.0f;
int weatherConditionCode         = -1;
int weatherPrecipProbMax         = 0;
int weatherPrecipProbMin         = 0;
String weatherConditionText      = "";
time_t lastWeatherUpdateTime     = 0;
int weatherHumidity              = 0;
float weatherWindSpeed           = 0.0f;
float weatherSoilMoisture0to7    = -1.0f;
float weatherSoilMoisture7to28   = -1.0f;
float weatherSoilMoisture28to100 = -1.0f;
float weatherSoilTemp0to7        = -999.0f;
float weatherSoilTemp7to28       = -999.0f;
float weatherSoilTemp28to100     = -999.0f;

static float hourlyRainPast[24]           = {0.0f};
static int currentHourIndex               = 0;
static bool alreadyUpdated                = false;
static unsigned long lastWeatherAttemptMs = 0;

// MARK: Calculate rain with duration
// (self-throttled)
bool updateCalculatedRainDataWithDuration() {
    if (!config.weather.enabled) {
        rain1h                     = 0.0f;
        rain24h                    = 0.0f;
        rainForecast               = 0.0f;
        calculatedRain             = 0.0f;
        weatherTemp                = 0.0f;
        weatherTempMax             = 0.0f;
        weatherTempMin             = 0.0f;
        weatherConditionCode       = 0;
        weatherConditionText       = "";
        weatherPrecipProbMax       = 0;
        weatherPrecipProbMin       = 0;
        weatherHumidity            = 0;
        weatherWindSpeed           = 0.0f;
        weatherSoilMoisture0to7    = -1.0f;
        weatherSoilMoisture7to28   = -1.0f;
        weatherSoilMoisture28to100 = -1.0f;
        weatherSoilTemp0to7        = -999.0f;
        weatherSoilTemp7to28       = -999.0f;
        weatherSoilTemp28to100     = -999.0f;
        weatherApiError            = false;
        return false;
    }
    if (WiFi.status() != WL_CONNECTED) return false;
    if (!checkUpdateRainData()) return false;

    println("Update calculated rain data");
    lastWeatherAttemptMs = millis();
    if (config.weather.durationPast <= 0) {
        println("Past duration must be greater than 0.");
        return false;
    }

    getWeatherOpenMeteo();
    return true;
}

// Check if it's time to update
bool checkUpdateRainData() {
    if (!updateLocaleTime()) return false;

    // 1. Regular hourly update at the start of each hour
    if (timeinfo.tm_min == 0 && !alreadyUpdated) {
        alreadyUpdated = true;
        println("Time to update rain data");
        return true;
    }
    if (timeinfo.tm_min != 0) {
        alreadyUpdated = false;
    }

    // 2. Retry every 5 minutes if the last update failed
    if (weatherApiError) {
        if (lastWeatherAttemptMs == 0 || (millis() - lastWeatherAttemptMs >= 300000)) {
            println(
                "Weather update is in error state. Retrying connection (5 min retry interval)...");
            return true;
        }
    }

    return false;
}

// MARK: Force immediate update
void getWeatherUpdateNow() {
    if (!config.weather.enabled) {
        println("Skipping weather update: Weather disabled.");
        rain1h                     = 0.0f;
        rain24h                    = 0.0f;
        rainForecast               = 0.0f;
        calculatedRain             = 0.0f;
        weatherTemp                = 0.0f;
        weatherTempMax             = 0.0f;
        weatherTempMin             = 0.0f;
        weatherConditionCode       = 0;
        weatherConditionText       = "";
        weatherPrecipProbMax       = 0;
        weatherPrecipProbMin       = 0;
        weatherHumidity            = 0;
        weatherWindSpeed           = 0.0f;
        weatherSoilMoisture0to7    = -1.0f;
        weatherSoilMoisture7to28   = -1.0f;
        weatherSoilMoisture28to100 = -1.0f;
        weatherSoilTemp0to7        = -999.0f;
        weatherSoilTemp7to28       = -999.0f;
        weatherSoilTemp28to100     = -999.0f;
        weatherApiError            = false;  // no error since disabled
        return;
    }
    if (WiFi.status() != WL_CONNECTED) {
        println("Skipping weather update: WiFi not connected");
        return;
    }
    println("Updating weather data now");
    lastWeatherAttemptMs = millis();

    getWeatherOpenMeteo();

    if (!weatherApiError) {
        lastWeatherUpdateTime = time(nullptr);
    }
}

int convertSunsetTimeTtoInt(time_t time) {
    struct tm* tm = localtime(&time);
    return tm->tm_hour * 100 + tm->tm_min;
}

// MARK: Open-Meteo
void getWeatherOpenMeteo() {
    WiFiClient client;
    HTTPClient http;
    http.setTimeout(10000);
    http.setFollowRedirects(HTTPC_FORCE_FOLLOW_REDIRECTS);
    // Open-Meteo weather API call. It returns current, hourly, and daily (sunset) data.
    String url =
        "http://api.open-meteo.com/v1/forecast?latitude=" + String(config.weather.latitude, 4) +
        "&longitude=" + String(config.weather.longitude, 4) +
        "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,"
        "soil_temperature_0_to_7cm,soil_temperature_7_to_28cm,soil_temperature_28_to_100cm,"
        "soil_moisture_0_to_7cm,soil_moisture_7_to_28cm,soil_moisture_28_to_100cm"
        "&hourly=precipitation,precipitation_probability&daily=sunset,temperature_2m_max,"
        "temperature_2m_min";

    if (config.weather.weatherModel.length() > 0 && config.weather.weatherModel != "best_match") {
        url += "&models=" + config.weather.weatherModel;
    }

    url += "&past_days=1&forecast_days=2&timezone=auto";

    printFormatted("Calling Open-Meteo (Free Heap: %d KB): %s\n", ESP.getFreeHeap() / 1024,
                   url.c_str());
    http.begin(client, url);
    int httpCode = http.GET();

    if (httpCode == 200) {
        String payload = http.getString();
        println("Received Open-Meteo weather data");

        JsonDocument doc;
        DeserializationError error = deserializeJson(doc, payload);
        payload                    = "";  // Free payload memory
        if (!error) {
            weatherTemp          = doc["current"]["temperature_2m"] | 0.0f;
            weatherHumidity      = doc["current"]["relative_humidity_2m"] | 0;
            weatherWindSpeed     = doc["current"]["wind_speed_10m"] | 0.0f;
            weatherConditionCode = doc["current"]["weather_code"] | 0;
            if (!doc["current"]["soil_temperature_0_to_7cm"].isNull() &&
                doc["current"]["soil_temperature_0_to_7cm"].is<float>()) {
                weatherSoilTemp0to7 = doc["current"]["soil_temperature_0_to_7cm"].as<float>();
                weatherSoilTemp7to28 =
                    doc["current"]["soil_temperature_7_to_28cm"].isNull()
                        ? weatherSoilTemp0to7
                        : doc["current"]["soil_temperature_7_to_28cm"].as<float>();
                weatherSoilTemp28to100 =
                    doc["current"]["soil_temperature_28_to_100cm"].isNull()
                        ? weatherSoilTemp0to7
                        : doc["current"]["soil_temperature_28_to_100cm"].as<float>();
            } else {
                weatherSoilTemp0to7    = -999.0f;
                weatherSoilTemp7to28   = -999.0f;
                weatherSoilTemp28to100 = -999.0f;
            }

            if (!doc["current"]["soil_moisture_0_to_7cm"].isNull() &&
                doc["current"]["soil_moisture_0_to_7cm"].is<float>()) {
                weatherSoilMoisture0to7 = doc["current"]["soil_moisture_0_to_7cm"].as<float>();
                weatherSoilMoisture7to28 =
                    doc["current"]["soil_moisture_7_to_28cm"].isNull()
                        ? weatherSoilMoisture0to7
                        : doc["current"]["soil_moisture_7_to_28cm"].as<float>();
                weatherSoilMoisture28to100 =
                    doc["current"]["soil_moisture_28_to_100cm"].isNull()
                        ? weatherSoilMoisture0to7
                        : doc["current"]["soil_moisture_28_to_100cm"].as<float>();
            } else {
                weatherSoilMoisture0to7    = -1.0f;
                weatherSoilMoisture7to28   = -1.0f;
                weatherSoilMoisture28to100 = -1.0f;
            }

            // Map WMO weather codes to text descriptions based on selected language
            int code    = weatherConditionCode;
            String cond = "Unbekannt";
            if (config.language == "en") {
                if (code == 0)
                    cond = "Clear";
                else if (code >= 1 && code <= 3)
                    cond = "Partly cloudy";
                else if (code == 45 || code == 48)
                    cond = "Fog";
                else if (code >= 51 && code <= 55)
                    cond = "Drizzle";
                else if (code >= 61 && code <= 65)
                    cond = "Rain";
                else if (code >= 71 && code <= 77)
                    cond = "Snow";
                else if (code >= 80 && code <= 82)
                    cond = "Rain showers";
                else if (code >= 95 && code <= 99)
                    cond = "Thunderstorm";
                else
                    cond = "Unknown";
            } else if (config.language == "fr") {
                if (code == 0)
                    cond = "Clair";
                else if (code >= 1 && code <= 3)
                    cond = "Partiellement nuageux";
                else if (code == 45 || code == 48)
                    cond = "Brouillard";
                else if (code >= 51 && code <= 55)
                    cond = "Bruine";
                else if (code >= 61 && code <= 65)
                    cond = "Pluie";
                else if (code >= 71 && code <= 77)
                    cond = "Neige";
                else if (code >= 80 && code <= 82)
                    cond = "Averses de pluie";
                else if (code >= 95 && code <= 99)
                    cond = "Orage";
                else
                    cond = "Inconnu";
            } else {  // "de" (default)
                if (code == 0)
                    cond = "Klar";
                else if (code >= 1 && code <= 3)
                    cond = "Teils bewölkt";
                else if (code == 45 || code == 48)
                    cond = "Nebel";
                else if (code >= 51 && code <= 55)
                    cond = "Nieselregen";
                else if (code >= 61 && code <= 65)
                    cond = "Regen";
                else if (code >= 71 && code <= 77)
                    cond = "Schnee";
                else if (code >= 80 && code <= 82)
                    cond = "Regenschauer";
                else if (code >= 95 && code <= 99)
                    cond = "Gewitter";
                else
                    cond = "Unbekannt";
            }
            weatherConditionText = cond;

            // Parse Sunset Time
            // daily.sunset index 0 is yesterday, index 1 is today
            const char* sunsetStr = doc["daily"]["sunset"][1] | "";
            if (strlen(sunsetStr) >= 16) {
                int h      = (sunsetStr[11] - '0') * 10 + (sunsetStr[12] - '0');
                int m      = (sunsetStr[14] - '0') * 10 + (sunsetStr[15] - '0');
                sunsetTime = h * 100 + m;
                printFormatted("Sunset from Open-Meteo: %02d:%02d\n", h, m);
            }
            weatherTempMax = doc["daily"]["temperature_2m_max"][1] | 0.0f;
            weatherTempMin = doc["daily"]["temperature_2m_min"][1] | 0.0f;

            // Calculate past/forecast rain
            if (updateLocaleTime()) {
                int currentHourIdx = 24 + timeinfo.tm_hour;  // index 24 is today 00:00 local time

                // Sum past rain
                calculatedRain = 0.0f;
                int startPast  = max(0, currentHourIdx - config.weather.durationPast);
                for (int i = startPast; i <= currentHourIdx; i++) {
                    calculatedRain += doc["hourly"]["precipitation"][i] | 0.0f;
                }

                // Sum forecast rain
                rainForecast    = 0.0f;
                int endForecast = min(72, currentHourIdx + config.weather.durationForecast);
                float maxPop    = 0.0f;
                float minPop    = 100.0f;
                for (int i = currentHourIdx + 1; i <= endForecast; i++) {
                    rainForecast += doc["hourly"]["precipitation"][i] | 0.0f;
                    float pop = doc["hourly"]["precipitation_probability"][i] | 0.0f;
                    if (pop > maxPop) maxPop = pop;
                    if (pop < minPop) minPop = pop;
                }
                weatherPrecipProbMax = (int)maxPop;
                weatherPrecipProbMin = (int)minPop;

                printFormatted(
                    "Open-Meteo - Temp: %.1f (%.1f-%.1f), Hum: %d%%, Wind: %.1f km/h, Code: %d, "
                    "Past rain: %.1f mm, Forecast rain: %.1f mm, POP: %d%%-%d%%\n",
                    weatherTemp, weatherTempMin, weatherTempMax, weatherHumidity, weatherWindSpeed,
                    weatherConditionCode, calculatedRain, rainForecast, weatherPrecipProbMin,
                    weatherPrecipProbMax);
            }
            weatherApiError = false;
        } else {
            printFormatted("deserializeJson() failed for Open-Meteo: %s\n", error.f_str());
            weatherApiError = true;
        }
    } else {
        printFormatted("Error on Open-Meteo HTTP request: %d\n", httpCode);
        weatherApiError = true;
    }
    http.end();
}