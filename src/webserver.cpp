#include "webserver.h"

#include <Arduino.h>
#include <ArduinoJson.h>
#include <LittleFS.h>
#include <Update.h>
#include <WiFi.h>

#include "WebSerialUtils.h"
#include "channels.h"
#include "configuration.h"
#include "flow_sensor.h"
#include "mqtt_client.h"
#include "ntp.h"
#include "sensors.h"
#include "watering.h"
#include "weather.h"
#include "wifi_portal.h"

AsyncWebServer server(80);
AsyncEventSource sse("/api/serial");

static bool pendingReboot            = false;
static unsigned long rebootRequestMs = 0;
bool otaInProgress                   = false;
static String otaConfigBackup;
static bool otaKeepConfig = true;

static void mergeJsonObjects(JsonObject dst, JsonObjectConst src) {
    for (JsonPairConst kv : src) {
        const char* key = kv.key().c_str();
        if (strcmp(key, "version") == 0) continue;  // Keep updated version from new image
        if (kv.value().is<JsonObjectConst>() && dst[key].is<JsonObject>()) {
            mergeJsonObjects(dst[key].as<JsonObject>(), kv.value().as<JsonObjectConst>());
        } else {
            dst[key] = kv.value();
        }
    }
}

// MARK: Helper: read JSON body
// For async POST body handler
static void handleJsonBody(AsyncWebServerRequest* request, uint8_t* data, size_t len, size_t index,
                           size_t total,
                           std::function<void(AsyncWebServerRequest*, JsonDocument&)> handler) {
    if (index == 0) {
        request->_tempObject = new String();
    }
    String* bodyBuffer = (String*)request->_tempObject;
    if (!bodyBuffer) return;

    for (size_t i = 0; i < len; i++) {
        *bodyBuffer += (char)data[i];
    }

    if (index + len < total) {
        return;  // More data coming
    }

    // All data received
    JsonDocument doc;
    DeserializationError err = deserializeJson(doc, *bodyBuffer);

    delete bodyBuffer;
    request->_tempObject = nullptr;

    if (err) {
        request->send(400, "application/json", "{\"error\":\"Invalid JSON\"}");
        return;
    }
    handler(request, doc);
}

// MARK: Route handlers

// MARK: GET /api/status
// Dashboard data
static void handleGetStatus(AsyncWebServerRequest* request) {
    JsonDocument doc;
    doc["time"]            = getCurrentTimeInt();
    doc["epoch"]           = (uint32_t)time(NULL);
    doc["emergencyActive"] = emergencyActive;
    doc["appName"]         = config.sys.appName;

    // Sensor data - only include if sensors configured
    float temp                        = getTemperature();
    float hum                         = getHumidity();
    int soil                          = getSoilMoisture();
    int rainSens                      = getRainPercent();
    bool hasTemp                      = !isnan(temp);
    bool hasHum                       = !isnan(hum);
    bool hasSoil                      = soil >= 0;
    bool hasRainSens                  = rainSens >= 0;
    doc["temperature"]                = hasTemp ? temp : 0;
    doc["humidity"]                   = hasHum ? hum : 0;
    doc["soilMoisture"]               = hasSoil ? soil : 0;
    doc["rainSensorVal"]              = hasRainSens ? rainSens : 0;
    doc["tempSensorName"]             = hasTemp ? getTemperatureSensorName() : "";
    doc["humSensorName"]              = hasHum ? getHumiditySensorName() : "";
    doc["soilSensorName"]             = hasSoil ? getSoilMoistureSensorName() : "";
    doc["hasTemperature"]             = hasTemp;
    doc["hasHumidity"]                = hasHum;
    doc["hasSoilMoisture"]            = hasSoil;
    doc["hasRainSensorVal"]           = hasRainSens;
    doc["sensorCount"]                = config.sensorCount;
    doc["rain"]                       = calculatedRain;
    doc["rainForecast"]               = rainForecast;
    doc["waterRestrictionActive"]     = isWaterRestrictionActive();
    doc["waterRestrictionEnabled"]    = config.automation.waterRestrictionEnabled;
    doc["waterRestrictionWarnManual"] = config.automation.waterRestrictionWarnManual;
    doc["weatherError"]               = weatherApiError;
    doc["durationForecast"]           = config.weather.durationForecast;
    doc["durationPast"]               = config.weather.durationPast;
    doc["weatherEnabled"]             = config.weather.enabled;
    doc["weatherShowForecast"]        = config.weather.showForecast;
    doc["weatherTemp"]                = weatherTemp;
    doc["weatherCode"]                = weatherConditionCode;
    doc["weatherText"]                = weatherConditionText;
    doc["weatherPrecipProbMax"]       = weatherPrecipProbMax;
    doc["weatherPrecipProbMin"]       = weatherPrecipProbMin;
    doc["weatherTempMax"]             = weatherTempMax;
    doc["weatherTempMin"]             = weatherTempMin;
    doc["weatherHum"]                 = weatherHumidity;
    doc["weatherWind"]                = weatherWindSpeed;
    if (weatherSoilMoisture0to7 >= 0.0f) {
        doc["weatherSoilM0_7"]    = weatherSoilMoisture0to7;
        doc["weatherSoilM7_28"]   = weatherSoilMoisture7to28;
        doc["weatherSoilM28_100"] = weatherSoilMoisture28to100;
    }
    if (weatherSoilTemp0to7 > -900.0f) {
        doc["weatherSoilT0_7"]    = weatherSoilTemp0to7;
        doc["weatherSoilT7_28"]   = weatherSoilTemp7to28;
        doc["weatherSoilT28_100"] = weatherSoilTemp28to100;
    }
    doc["sunsetTime"]        = sunsetTime;
    doc["weatherChannel"]    = config.weather.weatherChannel;
    doc["weatherModel"]      = config.weather.weatherModel;
    doc["lastWeatherUpdate"] = (long)lastWeatherUpdateTime;
    doc["mentionSunset"]     = config.automation.mentionSunset;
    doc["serverMillis"]      = millis();
    doc["timezone"]          = config.sys.timezone;
    doc["language"]          = config.language;

    // Channel states
    JsonArray chArr = doc["channels"].to<JsonArray>();
    for (int i = 0; i < config.channelCount; i++) {
        JsonObject ch = chArr.add<JsonObject>();
        ch["name"]    = config.channels[i].name;
        ch["type"]    = static_cast<int>(config.channels[i].type);
        ch["active"]  = isChannelActive(i);
        ch["enabled"] = config.channels[i].enabled;
        if (channelStates[i].startMillis > 0) {
            ch["startMs"]         = channelStates[i].startMillis;
            const char* origins[] = {"Manual", "Timer", "Timetable", "Web", "Button", "MQTT"};
            int oIdx              = static_cast<int>(channelStates[i].origin);
            ch["origin"]          = origins[oIdx < 6 ? oIdx : 0];
        }
        // Include pump assignment name for dashboard display
        int pumpIdx = config.channels[i].pumpChannelIndex;
        if (pumpIdx >= 0 && pumpIdx < config.channelCount) {
            ch["pumpName"] = config.channels[pumpIdx].name;
        }
    }

    // Watering state - provide full details for dashboard
    JsonObject wObj = doc["watering"].to<JsonObject>();
    wObj["active"]  = isWateringActive();
    if (isWateringActive()) {
        wObj["isParallel"] = wateringSeq.isParallel;
        if (wateringSeq.isParallel) {
            wObj["step"]       = 1;
            wObj["totalSteps"] = 1;
            String activeNames = "";
            int maxDur         = 0;
            for (int i = 0; i < wateringSeq.stepCount; i++) {
                int ch = wateringSeq.channelOrder[i];
                if (ch >= 0 && ch < config.channelCount) {
                    if (!wateringSeq.channelFinished[i]) {
                        if (activeNames.length() > 0) activeNames += ", ";
                        activeNames += config.channels[ch].name;
                    }
                    if (wateringSeq.durations[i] > maxDur) {
                        maxDur = wateringSeq.durations[i];
                    }
                }
            }
            if (activeNames.length() == 0) {
                for (int i = 0; i < wateringSeq.stepCount; i++) {
                    int ch = wateringSeq.channelOrder[i];
                    if (ch >= 0 && ch < config.channelCount) {
                        if (activeNames.length() > 0) activeNames += ", ";
                        activeNames += config.channels[ch].name;
                    }
                }
            }
            wObj["currentChannel"] = activeNames;
            wObj["duration"]       = maxDur;
        } else {
            int curStep        = wateringSeq.currentStep;
            wObj["step"]       = curStep + 1;
            wObj["totalSteps"] = wateringSeq.stepCount;
            wObj["duration"]   = wateringSeq.durations[curStep];
            if (curStep >= 0 && curStep < wateringSeq.stepCount) {
                int chIdx = wateringSeq.channelOrder[curStep];
                if (chIdx >= 0 && chIdx < config.channelCount) {
                    wObj["currentChannel"] = config.channels[chIdx].name;
                }
            }
        }
        wObj["endTime"]           = convertTimeToString(wateringSeq.endTime);
        wObj["startMs"]           = wateringSeq.startMillis;
        const char* originNames[] = {"Manual", "Timer", "Timetable", "Web", "Button", "MQTT"};
        int oIdx                  = static_cast<int>(wateringSeq.origin);
        wObj["origin"]            = originNames[oIdx < 6 ? oIdx : 0];
    }

    doc["emergency"]      = emergencyActive;
    doc["automaticMode"]  = config.automation.automaticMode;
    doc["seasonalAdjust"] = config.automation.seasonalAdjust;

    JsonObject tmr     = doc["timer"].to<JsonObject>();
    tmr["timeEnabled"] = config.timer.timeEnabled;
    tmr["time"]        = convertTimeToString(config.timer.time);

    // Weather data availability flag
    bool hasWeather       = config.weather.enabled;
    doc["hasWeatherData"] = hasWeather;

    // Timetable overview (used for "Next schedule" calculation in JS)
    JsonArray schedArr = doc["timetable"].to<JsonArray>();
    for (int sIdx = 0; sIdx < MAX_SCHEDULES; sIdx++) {
        JsonObject sch       = schedArr.add<JsonObject>();
        sch["enabled"]       = config.schedules[sIdx].enabled;
        sch["onTime"]        = convertTimeToString(config.schedules[sIdx].onTime);
        JsonArray activeDays = sch["activeDays"].to<JsonArray>();
        for (int d = 0; d < 7; d++) {
            activeDays.add(config.schedules[sIdx].activeDays[d]);
        }
        JsonArray dur = sch["durations"].to<JsonArray>();
        for (int c = 0; c < config.channelCount; c++) {
            dur.add(config.schedules[sIdx].durations[c]);
        }
    }

    // Recent log entries (last 7 or user configured max) for dashboard preview
    int maxPreview = config.sys.maxLogEntries < 5 ? config.sys.maxLogEntries : 5;
    if (maxPreview < 1) maxPreview = 1;
    JsonArray logArr = doc["recentLog"].to<JsonArray>();
    int logShow      = config.logCount < maxPreview ? config.logCount : maxPreview;
    for (int i = 0; i < logShow; i++) {
        int idx                   = (config.logHead - 1 - i + MAX_LOG_ENTRIES) % MAX_LOG_ENTRIES;
        const WateringLogEntry& e = config.log[idx];
        JsonObject entry          = logArr.add<JsonObject>();
        entry["date"]             = e.date;
        entry["start"]            = convertTimeToString(e.startTime);
        if (e.channelIndex == -1) {
            entry["channel"] = "EMERGENCY_ACT";
        } else if (e.channelIndex == -2) {
            entry["channel"] = "EMERGENCY_REL";
        } else {
            entry["channel"] = (e.channelIndex >= 0 && e.channelIndex < config.channelCount)
                                   ? config.channels[e.channelIndex].name
                                   : "?";
        }
        entry["duration"]     = e.durationMinutes;
        const char* origins[] = {"Manual", "Timer", "Timetable", "Web", "Button", "MQTT"};
        int oIdx              = e.origin;
        entry["origin"]       = origins[oIdx < 6 ? oIdx : 0];
    }

    // Flow sensor live metrics
    JsonObject flw       = doc["flow"].to<JsonObject>();
    flw["enabled"]       = config.flow.enabled;
    flw["pin"]           = config.flow.pin;
    flw["flowRate"]      = getFlowRate();
    flw["todayLiters"]   = getTodayLiters();
    flw["totalLiters"]   = getTotalLiters();
    flw["sessionLiters"] = getSessionLiters();
    flw["leakAlert"]     = getLeakAlert();

    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: GET /api/channels
static void handleGetChannels(AsyncWebServerRequest* request) {
    JsonDocument doc;
    doc["channelCount"] = config.channelCount;
    JsonArray arr       = doc["channels"].to<JsonArray>();
    for (int i = 0; i < config.channelCount; i++) {
        JsonObject ch          = arr.add<JsonObject>();
        ch["index"]            = i;
        ch["name"]             = config.channels[i].name;
        ch["type"]             = static_cast<int>(config.channels[i].type);
        ch["typeName"]         = channelTypeName(config.channels[i].type);
        ch["relayPin"]         = config.channels[i].relayPin;
        ch["buttonPin"]        = config.channels[i].buttonPin;
        ch["ledPin"]           = config.channels[i].ledPin;
        ch["enabled"]          = config.channels[i].enabled;
        ch["maxRunTime"]       = config.channels[i].maxRunTime;
        ch["pumpChannelIndex"] = config.channels[i].pumpChannelIndex;
        ch["active"]           = isChannelActive(i);
    }
    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: POST /api/channels
// Update channel config
static void handlePostChannelsBody(AsyncWebServerRequest* request, JsonDocument& doc) {
    if (doc["channelCount"].is<int>()) {
        config.channelCount = constrain(doc["channelCount"].as<int>(), 1, MAX_CHANNELS);
    }

    if (doc["stopValvesOnPumpStop"].is<bool>()) {
        config.automation.stopValvesOnPumpStop = doc["stopValvesOnPumpStop"];
    }
    if (doc["startPumpOnValveStart"].is<bool>()) {
        config.automation.startPumpOnValveStart = doc["startPumpOnValveStart"];
    }

    JsonArray arr = doc["channels"].as<JsonArray>();
    if (!arr.isNull()) {
        for (int i = 0; i < config.channelCount && i < (int)arr.size(); i++) {
            JsonObject ch = arr[i];
            if (ch["name"].is<const char*>()) config.channels[i].name = ch["name"].as<String>();
            if (ch["type"].is<int>()) config.channels[i].type = channelTypeFromInt(ch["type"]);
            if (ch["relayPin"].is<int>()) config.channels[i].relayPin = ch["relayPin"];
            if (ch["buttonPin"].is<int>()) config.channels[i].buttonPin = ch["buttonPin"];
            if (ch["ledPin"].is<int>()) config.channels[i].ledPin = ch["ledPin"];
            if (ch["enabled"].is<bool>()) config.channels[i].enabled = ch["enabled"];
            if (ch["maxRunTime"].is<int>()) config.channels[i].maxRunTime = ch["maxRunTime"];
            if (ch["pumpChannelIndex"].is<int>())
                config.channels[i].pumpChannelIndex = ch["pumpChannelIndex"];
        }
    }

    reinitChannelPins();
    requestSaveConfig();
    request->send(200, "application/json", "{\"status\":true}");
}

// MARK: GET /api/channeltoggle?id={id}
static void handleToggleChannel(AsyncWebServerRequest* request) {
    if (emergencyActive) {
        request->send(403, "application/json", "{\"error\":\"Not-Aus aktiv\"}");
        return;
    }
    if (!request->hasParam("id")) {
        request->send(400, "application/json", "{\"error\":\"Missing id\"}");
        return;
    }
    int id = request->getParam("id")->value().toInt();
    if (id < 0 || id >= config.channelCount) {
        request->send(400, "application/json", "{\"error\":\"Invalid channel id\"}");
        return;
    }

    toggleChannel(id, WateringOrigin::Web);

    if (isChannelActive(id)) {
        printFormatted("API: Channel '%s' manually activated\n", config.channels[id].name.c_str());
    } else {
        printFormatted("API: Channel '%s' manually deactivated\n",
                       config.channels[id].name.c_str());
    }

    JsonDocument doc;
    doc["id"]     = id;
    doc["active"] = isChannelActive(id);
    doc["name"]   = config.channels[id].name;
    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: GET /api/sensors
static void handleGetSensors(AsyncWebServerRequest* request) {
    JsonDocument doc;
    doc["sensorCount"] = config.sensorCount;
    JsonArray arr      = doc["sensors"].to<JsonArray>();
    for (int i = 0; i < config.sensorCount; i++) {
        JsonObject s           = arr.add<JsonObject>();
        s["index"]             = i;
        s["type"]              = static_cast<int>(config.sensors[i].type);
        s["typeName"]          = sensorTypeName(config.sensors[i].type);
        s["dataPin"]           = config.sensors[i].dataPin;
        s["powerPin"]          = config.sensors[i].powerPin;
        s["i2cAddress"]        = config.sensors[i].i2cAddress;
        s["enabled"]           = config.sensors[i].enabled;
        s["name"]              = config.sensors[i].name;
        s["soilMin"]           = config.sensors[i].soilMin;
        s["soilMax"]           = config.sensors[i].soilMax;
        s["offset"]            = config.sensors[i].offset;
        s["tempOffset"]        = config.sensors[i].tempOffset;
        s["humidityOffset"]    = config.sensors[i].humidityOffset;
        s["pressureOffset"]    = config.sensors[i].pressureOffset;
        s["heaterAutoEnabled"] = config.sensors[i].heaterAutoEnabled;
        s["heaterMode"]        = config.sensors[i].heaterMode;
        s["heaterTime"]        = config.sensors[i].heaterTime;
        s["heaterDuration"]    = config.sensors[i].heaterDuration;
        s["heaterThreshold"]   = config.sensors[i].heaterThreshold;
        s["heaterCooldown"]    = config.sensors[i].heaterCooldown;
        s["heaterActive"]      = isSensorHeating(i);
        s["heaterRemaining"]   = getSensorHeaterRemainingSeconds(i);
        s["heaterCooling"]     = isSensorCooling(i);
        s["available"]         = isSensorAvailable(i);

        SensorReading r     = getSensorReading(i);
        JsonObject val      = s["values"].to<JsonObject>();
        val["temperature"]  = r.valid && !isnan(r.temperature) ? r.temperature : 0;
        val["humidity"]     = r.valid && !isnan(r.humidity) ? r.humidity : 0;
        val["pressure"]     = r.valid && !isnan(r.pressure) ? r.pressure : 0;
        val["soilMoisture"] = r.valid && r.soilMoisture >= 0 ? r.soilMoisture : -1;
        val["rainPercent"]  = r.valid && r.rainPercent >= 0 ? r.rainPercent : -1;
        val["valid"]        = r.valid;
    }
    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: POST /api/sensors
static void handlePostSensorsBody(AsyncWebServerRequest* request, JsonDocument& doc) {
    if (doc["sensorCount"].is<int>()) {
        config.sensorCount = constrain(doc["sensorCount"].as<int>(), 0, MAX_SENSORS);
    }
    JsonArray arr = doc["sensors"].as<JsonArray>();
    if (!arr.isNull()) {
        for (int i = 0; i < config.sensorCount && i < (int)arr.size(); i++) {
            JsonObject s = arr[i];
            if (s["type"].is<int>())
                config.sensors[i].type = static_cast<SensorType>(s["type"].as<int>());
            if (s["dataPin"].is<int>()) config.sensors[i].dataPin = s["dataPin"];
            if (s["powerPin"].is<int>()) config.sensors[i].powerPin = s["powerPin"];
            if (s["i2cAddress"].is<int>()) config.sensors[i].i2cAddress = s["i2cAddress"];
            if (s["enabled"].is<bool>()) config.sensors[i].enabled = s["enabled"];
            if (s["name"].is<const char*>()) config.sensors[i].name = s["name"].as<String>();
            if (s["soilMin"].is<int>()) config.sensors[i].soilMin = s["soilMin"];
            if (s["soilMax"].is<int>()) config.sensors[i].soilMax = s["soilMax"];
            if (s["offset"].is<float>()) config.sensors[i].offset = s["offset"];
            if (s["tempOffset"].is<float>()) config.sensors[i].tempOffset = s["tempOffset"];
            if (s["humidityOffset"].is<float>())
                config.sensors[i].humidityOffset = s["humidityOffset"];
            if (s["pressureOffset"].is<float>())
                config.sensors[i].pressureOffset = s["pressureOffset"];
            if (s["heaterAutoEnabled"].is<bool>())
                config.sensors[i].heaterAutoEnabled = s["heaterAutoEnabled"];
            if (s["heaterMode"].is<int>())
                config.sensors[i].heaterMode = constrain(s["heaterMode"].as<int>(), 0, 2);
            if (s["heaterTime"].is<int>()) config.sensors[i].heaterTime = s["heaterTime"];
            if (s["heaterDuration"].is<int>())
                config.sensors[i].heaterDuration = constrain(s["heaterDuration"].as<int>(), 2, 60);
            if (s["heaterThreshold"].is<int>())
                config.sensors[i].heaterThreshold =
                    constrain(s["heaterThreshold"].as<int>(), 50, 100);
            if (s["heaterCooldown"].is<int>())
                config.sensors[i].heaterCooldown =
                    constrain(s["heaterCooldown"].as<int>(), 5, 1440);
        }
    }
    requestSaveConfig();
    request->send(200, "application/json",
                  "{\"status\":true,\"message\":\"Sensor config saved. Reboot recommended.\"}");
}

// MARK: POST /api/sensors/heater
static void handlePostSensorHeaterBody(AsyncWebServerRequest* request, JsonDocument& doc) {
    int idx      = doc["index"] | 0;
    int duration = doc["duration"] | 10;
    if (idx < 0 || idx >= config.sensorCount) {
        request->send(400, "application/json",
                      "{\"status\":false,\"message\":\"Invalid sensor index\"}");
        return;
    }
    SensorType t = config.sensors[idx].type;
    if (t != SensorType::SHT3X && t != SensorType::SHT4X) {
        request->send(400, "application/json",
                      "{\"status\":false,\"message\":\"Sensor does not support heater\"}");
        return;
    }
    if (!config.sensors[idx].enabled) {
        request->send(200, "application/json",
                      "{\"status\":false,\"message\":\"Sensor is disabled\"}");
        return;
    }
    if (!isSensorAvailable(idx)) {
        request->send(200, "application/json",
                      "{\"status\":false,\"sensorUnavailable\":true,\"message\":\"Sensor not found "
                      "or offline\"}");
        return;
    }
    duration = constrain(duration, 2, 60);
    bool ok  = triggerSensorHeater(idx, duration);
    JsonDocument resp;
    resp["status"]    = ok;
    resp["message"]   = ok ? "Sensor heater activated" : "Failed to activate heater";
    resp["index"]     = idx;
    resp["duration"]  = duration;
    resp["active"]    = isSensorHeating(idx);
    resp["remaining"] = getSensorHeaterRemainingSeconds(idx);
    String response;
    serializeJson(resp, response);
    request->send(200, "application/json", response);
}

// MARK: GET /api/sensors/heater?index=0
static void handleGetSensorHeater(AsyncWebServerRequest* request) {
    int idx = request->hasParam("index") ? request->getParam("index")->value().toInt() : 0;
    JsonDocument resp;
    resp["index"]     = idx;
    resp["active"]    = isSensorHeating(idx);
    resp["remaining"] = getSensorHeaterRemainingSeconds(idx);
    resp["cooling"]   = isSensorCooling(idx);
    String response;
    serializeJson(resp, response);
    request->send(200, "application/json", response);
}

// MARK: GET /api/sensors/calibrate?index=0&pin=33&powerPin=-1
static void handleCalibrateSensor(AsyncWebServerRequest* request) {
    int idx = request->hasParam("index") ? request->getParam("index")->value().toInt() : -1;

    int pin = -1;
    if (request->hasParam("pin")) {
        String pinStr = request->getParam("pin")->value();
        if (pinStr.length() > 0 && pinStr != "NaN" && pinStr != "null") {
            pin = pinStr.toInt();
        }
    }
    if (pin < 0 && idx >= 0 && idx < config.sensorCount) {
        pin = config.sensors[idx].dataPin;
    }

    int pwr = -1;
    if (request->hasParam("powerPin")) {
        String pwrStr = request->getParam("powerPin")->value();
        if (pwrStr.length() > 0 && pwrStr != "NaN" && pwrStr != "null") {
            pwr = pwrStr.toInt();
        }
    } else if (idx >= 0 && idx < config.sensorCount) {
        pwr = config.sensors[idx].powerPin;
    }

    int raw = readSensorRaw(idx, pin, pwr);

    JsonDocument doc;
    doc["index"] = idx;
    doc["pin"]   = (pin >= 0) ? pin : -1;
    doc["raw"]   = raw;
    doc["valid"] = (raw >= 0 && raw <= 4095);

    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: GET /api/pins
static void handleGetPins(AsyncWebServerRequest* request) {
    JsonDocument doc;
    JsonArray arr = doc["pins"].to<JsonArray>();
    for (int pin = 0; pin <= 39; pin++) {
        JsonObject p     = arr.add<JsonObject>();
        p["gpio"]        = pin;
        p["validOutput"] = isValidOutputPin(pin);
        p["validInput"]  = isValidInputPin(pin);
        p["inUse"]       = isPinInUse(pin);
        String warn      = getPinWarning(pin, "relay");
        if (warn.length() > 0) p["warning"] = warn;
    }
    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: GET/POST /api/timer
static void handleGetTimer(AsyncWebServerRequest* request) {
    JsonDocument doc;
    doc["duration"]    = config.timer.duration;
    doc["time"]        = convertTimeToString(config.timer.time);
    doc["timeEnabled"] = config.timer.timeEnabled;
    doc["allChannels"] = config.timer.allChannels;
    JsonArray sel      = doc["selectedChannels"].to<JsonArray>();
    for (int i = 0; i < MAX_CHANNELS; i++) sel.add(config.timer.selectedChannels[i]);
    doc["active"] = isWateringActive() && wateringSeq.origin == WateringOrigin::Timer;
    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

static void handlePostTimerBody(AsyncWebServerRequest* request, JsonDocument& doc) {
    if (doc["duration"].is<int>()) config.timer.duration = doc["duration"];
    if (doc["timeEnabled"].is<bool>()) config.timer.timeEnabled = doc["timeEnabled"];
    if (doc["allChannels"].is<bool>()) config.timer.allChannels = doc["allChannels"];

    if (doc["time"].is<const char*>()) {
        String t          = doc["time"].as<String>();
        config.timer.time = convertTimeToInt(t);
    }

    JsonArray selArr = doc["selectedChannels"].as<JsonArray>();
    if (!selArr.isNull()) {
        for (int i = 0; i < MAX_CHANNELS; i++) {
            config.timer.selectedChannels[i] = (i < (int)selArr.size()) ? selArr[i].as<int>() : -1;
        }
    }

    request->send(200, "application/json", "{\"status\":true}");
}

// MARK: POST /api/timer/start
// Immediately start timer
static void handleStartTimerBody(AsyncWebServerRequest* request, JsonDocument& doc) {
    int duration = doc["duration"] | config.timer.duration;

    int channels[MAX_CHANNELS];
    int durations[MAX_CHANNELS];
    int count = 0;

    JsonArray selArr = doc["selectedChannels"].as<JsonArray>();
    if (!selArr.isNull()) {
        for (int i = 0; i < (int)selArr.size() && count < MAX_CHANNELS; i++) {
            int ch = selArr[i].as<int>();
            if (ch >= 0 && ch < config.channelCount && config.channels[ch].enabled) {
                channels[count]  = ch;
                durations[count] = duration;
                count++;
            }
        }
    } else {
        // Use configured selection
        for (int i = 0; i < MAX_CHANNELS; i++) {
            int ch = config.timer.selectedChannels[i];
            if (ch >= 0 && ch < config.channelCount && config.channels[ch].enabled) {
                channels[count]  = ch;
                durations[count] = duration;
                count++;
            }
        }
    }

    if (count > 0) {
        manualOverrideRestriction = true;
        startWateringSequence(channels, durations, count, WateringOrigin::Timer);
        request->send(200, "application/json", "{\"status\":true}");
    } else {
        request->send(400, "application/json",
                      "{\"status\":false,\"message\":\"No channels selected\"}");
    }
}

// MARK: GET/POST /api/stop
static void handleStopAll(AsyncWebServerRequest* request) {
    println("API: Stop all requested (via /api/stop)");
    stopWatering();
    request->send(200, "application/json", "{\"status\":true}");
}

// MARK: GET/POST /api/timetable
static void handleGetTimetable(AsyncWebServerRequest* request) {
    JsonDocument doc;
    JsonArray arr = doc["schedules"].to<JsonArray>();
    for (int s = 0; s < MAX_SCHEDULES; s++) {
        JsonObject sch       = arr.add<JsonObject>();
        sch["enabled"]       = config.schedules[s].enabled;
        sch["onTime"]        = convertTimeToString(config.schedules[s].onTime);
        JsonArray activeDays = sch["activeDays"].to<JsonArray>();
        for (int d = 0; d < 7; d++) {
            activeDays.add(config.schedules[s].activeDays[d]);
        }
        JsonArray dur = sch["durations"].to<JsonArray>();
        for (int c = 0; c < config.channelCount; c++) {
            dur.add(config.schedules[s].durations[c]);
        }
    }
    doc["channelCount"] = config.channelCount;
    doc["maxSchedules"] = MAX_SCHEDULES;
    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

static void handlePostTimetableBody(AsyncWebServerRequest* request, JsonDocument& doc) {
    JsonArray schedArr = doc["schedules"].as<JsonArray>();
    if (!schedArr.isNull()) {
        for (int s = 0; s < MAX_SCHEDULES && s < (int)schedArr.size(); s++) {
            JsonObject sch = schedArr[s];
            if (sch["enabled"].is<bool>()) config.schedules[s].enabled = sch["enabled"];
            if (sch["onTime"].is<int>()) {
                config.schedules[s].onTime = sch["onTime"].as<int>();
            } else if (sch["onTime"].is<const char*>()) {
                config.schedules[s].onTime = convertTimeToInt(sch["onTime"].as<String>());
            }
            JsonArray activeDays = sch["activeDays"].as<JsonArray>();
            if (!activeDays.isNull()) {
                for (int d = 0; d < 7 && d < (int)activeDays.size(); d++) {
                    config.schedules[s].activeDays[d] = activeDays[d] | false;
                }
            }
            JsonArray dur = sch["durations"].as<JsonArray>();
            if (!dur.isNull()) {
                for (int c = 0; c < MAX_CHANNELS && c < (int)dur.size(); c++) {
                    config.schedules[s].durations[c] = dur[c] | 0;
                }
            }
        }
    }
    requestSaveConfig();
    request->send(200, "application/json", "{\"status\":true}");
}

// MARK: GET/POST /api/settings
static void handleGetSettings(AsyncWebServerRequest* request) {
    JsonDocument doc;
    doc["language"] = config.language;

    // Channels (needed for Settings --> Channels tab)
    doc["channelCount"] = config.channelCount;
    JsonArray chArr     = doc["channels"].to<JsonArray>();
    for (int i = 0; i < config.channelCount; i++) {
        JsonObject ch          = chArr.add<JsonObject>();
        ch["name"]             = config.channels[i].name;
        ch["type"]             = static_cast<int>(config.channels[i].type);
        ch["relayPin"]         = config.channels[i].relayPin;
        ch["buttonPin"]        = config.channels[i].buttonPin;
        ch["ledPin"]           = config.channels[i].ledPin;
        ch["enabled"]          = config.channels[i].enabled;
        ch["maxRunTime"]       = config.channels[i].maxRunTime;
        ch["pumpChannelIndex"] = config.channels[i].pumpChannelIndex;
    }

    // Sensors (needed for Settings --> Sensors tab)
    doc["sensorCount"] = config.sensorCount;
    JsonArray snArr    = doc["sensors"].to<JsonArray>();
    for (int i = 0; i < config.sensorCount; i++) {
        JsonObject sn           = snArr.add<JsonObject>();
        sn["name"]              = config.sensors[i].name;
        sn["type"]              = static_cast<int>(config.sensors[i].type);
        sn["dataPin"]           = config.sensors[i].dataPin;
        sn["powerPin"]          = config.sensors[i].powerPin;
        sn["i2cAddress"]        = config.sensors[i].i2cAddress;
        sn["enabled"]           = config.sensors[i].enabled;
        sn["soilMin"]           = config.sensors[i].soilMin;
        sn["soilMax"]           = config.sensors[i].soilMax;
        sn["offset"]            = config.sensors[i].offset;
        sn["tempOffset"]        = config.sensors[i].tempOffset;
        sn["humidityOffset"]    = config.sensors[i].humidityOffset;
        sn["pressureOffset"]    = config.sensors[i].pressureOffset;
        sn["heaterAutoEnabled"] = config.sensors[i].heaterAutoEnabled;
        sn["heaterMode"]        = config.sensors[i].heaterMode;
        sn["heaterTime"]        = config.sensors[i].heaterTime;
        sn["heaterDuration"]    = config.sensors[i].heaterDuration;
        sn["heaterThreshold"]   = config.sensors[i].heaterThreshold;
        sn["heaterCooldown"]    = config.sensors[i].heaterCooldown;
    }

    // Network
    JsonObject net    = doc["network"].to<JsonObject>();
    net["ssid"]       = WiFi.SSID();
    net["hostname"]   = config.network.hostname;
    net["apName"]     = config.network.apName;
    net["apPassword"] = config.network.apPassword;

    // Weather
    JsonObject wth          = doc["weather"].to<JsonObject>();
    wth["enabled"]          = config.weather.enabled;
    wth["showForecast"]     = config.weather.showForecast;
    wth["weatherChannel"]   = config.weather.weatherChannel;
    wth["weatherModel"]     = config.weather.weatherModel;
    wth["apiKey"]           = config.weather.apiKey;
    wth["latitude"]         = config.weather.latitude;
    wth["longitude"]        = config.weather.longitude;
    wth["durationPast"]     = config.weather.durationPast;
    wth["durationForecast"] = config.weather.durationForecast;

    // Automation
    JsonObject aut                   = doc["automation"].to<JsonObject>();
    aut["automaticMode"]             = config.automation.automaticMode;
    aut["precipitationMode"]         = config.automation.precipitationMode;
    aut["precipitationModeForecast"] = config.automation.precipitationModeForecast;
    aut["precipitationProbabilityModeForecast"] =
        config.automation.precipitationProbabilityModeForecast;
    aut["precipitationAmount"]              = config.automation.precipitationAmount;
    aut["precipitationAmountForecast"]      = config.automation.precipitationAmountForecast;
    aut["precipitationProbabilityForecast"] = config.automation.precipitationProbabilityForecast;
    aut["mentionSunset"]                    = config.automation.mentionSunset;
    aut["soilMoistureMode"]                 = config.automation.soilMoistureMode;
    aut["soilMoistureThreshold"]            = config.automation.soilMoistureThreshold;
    aut["frostProtection"]                  = config.automation.frostProtection;
    aut["frostTemperature"]                 = config.automation.frostTemperature;
    aut["waterRestrictionEnabled"]          = config.automation.waterRestrictionEnabled;
    aut["waterRestrictionStartTime"]        = config.automation.waterRestrictionStartTime;
    aut["waterRestrictionEndTime"]          = config.automation.waterRestrictionEndTime;
    aut["waterRestrictionTempThreshold"]    = config.automation.waterRestrictionTempThreshold;
    aut["waterRestrictionAbortActive"]      = config.automation.waterRestrictionAbortActive;
    aut["waterRestrictionTempSource"]       = config.automation.waterRestrictionTempSource;
    aut["waterRestrictionWarnManual"]       = config.automation.waterRestrictionWarnManual;
    aut["frostValveProtection"]             = config.automation.frostValveProtection;
    aut["rainSensorPin"]                    = config.automation.rainSensorPin;
    aut["rainSensorActiveHigh"]             = config.automation.rainSensorActiveHigh;
    aut["useRainSensor"]                    = config.automation.useRainSensor;
    aut["rainSensorIndex"]                  = config.automation.rainSensorIndex;
    aut["rainSensorThreshold"]              = config.automation.rainSensorThreshold;
    aut["soilSensorIndex"]                  = config.automation.soilSensorIndex;
    aut["channelDelay"]                     = config.automation.channelDelay;
    aut["seasonalAdjust"]                   = config.automation.seasonalAdjust;
    aut["pumpLeadTime"]                     = config.automation.pumpLeadTime;
    aut["pumpLagTime"]                      = config.automation.pumpLagTime;
    aut["stopValvesOnPumpStop"]             = config.automation.stopValvesOnPumpStop;
    aut["startPumpOnValveStart"]            = config.automation.startPumpOnValveStart;
    aut["synchronousWatering"]              = config.automation.synchronousWatering;

    // MQTT
    JsonObject mqt                = doc["mqtt"].to<JsonObject>();
    mqt["enabled"]                = config.mqtt.enabled;
    mqt["server"]                 = config.mqtt.server;
    mqt["port"]                   = config.mqtt.port;
    mqt["user"]                   = config.mqtt.user;
    mqt["topicPrefix"]            = config.mqtt.topicPrefix;
    mqt["homeAssistantDiscovery"] = config.mqtt.homeAssistantDiscovery;
    mqt["connected"]              = MQTTClient::isConnected();

    // System
    JsonObject sysObj           = doc["sys"].to<JsonObject>();
    sysObj["autoRebootEnabled"] = config.sys.autoRebootEnabled;
    sysObj["autoRebootTime"]    = config.sys.autoRebootTime;
    sysObj["maxLogEntries"]     = config.sys.maxLogEntries;
    sysObj["buttonLock"]        = config.sys.buttonLock;
    sysObj["statusLedEnabled"]  = config.sys.statusLedEnabled;
    sysObj["statusLedPin"]      = config.sys.statusLedPin;
    sysObj["offlineMode"]       = config.sys.offlineMode;
    sysObj["appName"]           = config.sys.appName;
    sysObj["ntpServer"]         = config.sys.ntpServer;
    sysObj["timezone"]          = config.sys.timezone;

    // Flow sensor settings
    JsonObject flowObj                      = doc["flow"].to<JsonObject>();
    flowObj["enabled"]                      = config.flow.enabled;
    flowObj["pin"]                          = config.flow.pin;
    flowObj["pulsesPerLiter"]               = config.flow.pulsesPerLiter;
    flowObj["leakDetection"]                = config.flow.leakDetection;
    flowObj["dryRunProtection"]             = config.flow.dryRunProtection;
    flowObj["leakFlowWithoutDemandTimeout"] = config.flow.leakFlowWithoutDemandTimeout;
    flowObj["leakNoFlowTimeout"]            = config.flow.leakNoFlowTimeout;
    flowObj["minFlowThreshold"]             = config.flow.minFlowThreshold;

    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: GET /api/automode/toggle
static void handleToggleAutoMode(AsyncWebServerRequest* request) {
    config.automation.automaticMode = !config.automation.automaticMode;
    requestSaveConfig();
    JsonDocument doc;
    doc["automaticMode"] = config.automation.automaticMode;
    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: POST /api/settings
static void handlePostSettingsBody(AsyncWebServerRequest* request, JsonDocument& doc) {
    if (doc["language"].is<const char*>()) config.language = doc["language"].as<String>();

    // Network
    if (doc["network"].is<JsonObject>()) {
        JsonObject net = doc["network"];
        if (!net["hostname"].isNull()) config.network.hostname = net["hostname"].as<String>();
        if (!net["apName"].isNull()) config.network.apName = net["apName"].as<String>();
        if (!net["apPassword"].isNull()) config.network.apPassword = net["apPassword"].as<String>();
    }

    // Weather
    if (doc["weather"].is<JsonObject>()) {
        JsonObject wth = doc["weather"];
        if (wth["enabled"].is<bool>()) config.weather.enabled = wth["enabled"];
        if (wth["showForecast"].is<bool>()) config.weather.showForecast = wth["showForecast"];
        if (wth["weatherChannel"].is<const char*>())
            config.weather.weatherChannel = wth["weatherChannel"].as<String>();
        if (wth["weatherModel"].is<const char*>())
            config.weather.weatherModel = wth["weatherModel"].as<String>();
        if (wth["apiKey"].is<const char*>()) config.weather.apiKey = wth["apiKey"].as<String>();
        if (wth["latitude"].is<float>()) config.weather.latitude = wth["latitude"];
        if (wth["longitude"].is<float>()) config.weather.longitude = wth["longitude"];
        if (wth["durationPast"].is<int>()) config.weather.durationPast = wth["durationPast"];
        if (wth["durationForecast"].is<int>())
            config.weather.durationForecast = wth["durationForecast"];
    }

    // Automation
    if (doc["automation"].is<JsonObject>()) {
        JsonObject aut = doc["automation"];
        if (aut["automaticMode"].is<bool>()) config.automation.automaticMode = aut["automaticMode"];
        if (aut["precipitationMode"].is<bool>())
            config.automation.precipitationMode = aut["precipitationMode"];
        if (aut["precipitationModeForecast"].is<bool>())
            config.automation.precipitationModeForecast = aut["precipitationModeForecast"];
        if (aut["precipitationProbabilityModeForecast"].is<bool>())
            config.automation.precipitationProbabilityModeForecast =
                aut["precipitationProbabilityModeForecast"];
        if (aut["precipitationAmount"].is<float>())
            config.automation.precipitationAmount = aut["precipitationAmount"];
        if (aut["precipitationAmountForecast"].is<float>())
            config.automation.precipitationAmountForecast = aut["precipitationAmountForecast"];
        if (aut["precipitationProbabilityForecast"].is<int>())
            config.automation.precipitationProbabilityForecast =
                aut["precipitationProbabilityForecast"];
        if (aut["mentionSunset"].is<bool>()) config.automation.mentionSunset = aut["mentionSunset"];
        if (aut["soilMoistureMode"].is<bool>())
            config.automation.soilMoistureMode = aut["soilMoistureMode"];
        if (aut["soilMoistureThreshold"].is<int>())
            config.automation.soilMoistureThreshold = aut["soilMoistureThreshold"];
        if (aut["frostProtection"].is<bool>())
            config.automation.frostProtection = aut["frostProtection"];
        if (aut["frostTemperature"].is<float>())
            config.automation.frostTemperature = aut["frostTemperature"];
        if (aut["waterRestrictionEnabled"].is<bool>())
            config.automation.waterRestrictionEnabled = aut["waterRestrictionEnabled"];
        if (aut["waterRestrictionStartTime"].is<int>())
            config.automation.waterRestrictionStartTime = aut["waterRestrictionStartTime"];
        if (aut["waterRestrictionEndTime"].is<int>())
            config.automation.waterRestrictionEndTime = aut["waterRestrictionEndTime"];
        if (aut["waterRestrictionTempThreshold"].is<float>())
            config.automation.waterRestrictionTempThreshold = aut["waterRestrictionTempThreshold"];
        if (aut["waterRestrictionAbortActive"].is<bool>())
            config.automation.waterRestrictionAbortActive = aut["waterRestrictionAbortActive"];
        if (aut["waterRestrictionTempSource"].is<int>())
            config.automation.waterRestrictionTempSource = aut["waterRestrictionTempSource"];
        if (aut["waterRestrictionWarnManual"].is<bool>())
            config.automation.waterRestrictionWarnManual = aut["waterRestrictionWarnManual"];
        if (aut["frostValveProtection"].is<bool>())
            config.automation.frostValveProtection = aut["frostValveProtection"];
        if (aut["useRainSensor"].is<bool>()) config.automation.useRainSensor = aut["useRainSensor"];
        if (aut["rainSensorActiveHigh"].is<bool>())
            config.automation.rainSensorActiveHigh = aut["rainSensorActiveHigh"];
        // Support old JSON structure and new Sensor Index
        if (aut["rainSensorPin"].is<int>()) config.automation.rainSensorPin = aut["rainSensorPin"];
        if (aut["rainSensorIndex"].is<int>())
            config.automation.rainSensorIndex = aut["rainSensorIndex"];
        if (aut["rainSensorThreshold"].is<int>())
            config.automation.rainSensorThreshold = aut["rainSensorThreshold"];
        if (aut["soilSensorIndex"].is<int>())
            config.automation.soilSensorIndex = aut["soilSensorIndex"];
        if (aut["channelDelay"].is<int>()) config.automation.channelDelay = aut["channelDelay"];
        if (aut["seasonalAdjust"].is<int>())
            config.automation.seasonalAdjust = aut["seasonalAdjust"];
        if (aut["pumpLeadTime"].is<int>()) config.automation.pumpLeadTime = aut["pumpLeadTime"];
        if (aut["pumpLagTime"].is<int>()) config.automation.pumpLagTime = aut["pumpLagTime"];
        if (aut["stopValvesOnPumpStop"].is<bool>())
            config.automation.stopValvesOnPumpStop = aut["stopValvesOnPumpStop"];
        if (aut["startPumpOnValveStart"].is<bool>())
            config.automation.startPumpOnValveStart = aut["startPumpOnValveStart"];
        if (aut["synchronousWatering"].is<bool>())
            config.automation.synchronousWatering = aut["synchronousWatering"];
    }

    // MQTT
    if (doc["mqtt"].is<JsonObject>()) {
        JsonObject mqt = doc["mqtt"];
        if (mqt["enabled"].is<bool>()) config.mqtt.enabled = mqt["enabled"];
        if (mqt["server"].is<const char*>()) config.mqtt.server = mqt["server"].as<String>();
        if (mqt["port"].is<int>()) config.mqtt.port = mqt["port"];
        if (mqt["user"].is<const char*>()) config.mqtt.user = mqt["user"].as<String>();
        if (mqt["password"].is<const char*>()) config.mqtt.password = mqt["password"].as<String>();
        if (mqt["topicPrefix"].is<const char*>())
            config.mqtt.topicPrefix = mqt["topicPrefix"].as<String>();
        if (mqt["homeAssistantDiscovery"].is<bool>())
            config.mqtt.homeAssistantDiscovery = mqt["homeAssistantDiscovery"];
    }

    // System
    if (doc["sys"].is<JsonObject>()) {
        JsonObject sysObj = doc["sys"];
        int oldPin        = config.sys.statusLedPin;
        bool oldEnabled   = config.sys.statusLedEnabled;
        if (sysObj["autoRebootEnabled"].is<bool>())
            config.sys.autoRebootEnabled = sysObj["autoRebootEnabled"];
        if (sysObj["autoRebootTime"].is<int>())
            config.sys.autoRebootTime = sysObj["autoRebootTime"];
        if (sysObj["maxLogEntries"].is<int>()) {
            config.sys.maxLogEntries =
                constrain(sysObj["maxLogEntries"].as<int>(), 1, MAX_LOG_ENTRIES);
        }
        if (sysObj["buttonLock"].is<bool>()) config.sys.buttonLock = sysObj["buttonLock"];
        if (sysObj["statusLedEnabled"].is<bool>())
            config.sys.statusLedEnabled = sysObj["statusLedEnabled"];
        if (sysObj["statusLedPin"].is<int>()) config.sys.statusLedPin = sysObj["statusLedPin"];
        if (sysObj["offlineMode"].is<bool>()) config.sys.offlineMode = sysObj["offlineMode"];
        if (!sysObj["appName"].isNull()) config.sys.appName = sysObj["appName"].as<String>();
        if (!sysObj["ntpServer"].isNull()) config.sys.ntpServer = sysObj["ntpServer"].as<String>();
        if (!sysObj["timezone"].isNull()) config.sys.timezone = sysObj["timezone"].as<String>();

        if (config.sys.statusLedPin != oldPin || config.sys.statusLedEnabled != oldEnabled) {
            initChannelPins();
        }
    }

    // Flow Sensor
    if (doc["flow"].is<JsonObject>()) {
        JsonObject flw  = doc["flow"];
        int oldPin      = config.flow.pin;
        bool oldEnabled = config.flow.enabled;
        if (flw["enabled"].is<bool>()) config.flow.enabled = flw["enabled"];
        if (flw["pin"].is<int>()) config.flow.pin = flw["pin"];
        if (flw["pulsesPerLiter"].is<float>()) config.flow.pulsesPerLiter = flw["pulsesPerLiter"];
        if (flw["leakDetection"].is<bool>()) config.flow.leakDetection = flw["leakDetection"];
        if (flw["dryRunProtection"].is<bool>())
            config.flow.dryRunProtection = flw["dryRunProtection"];
        if (flw["leakFlowWithoutDemandTimeout"].is<int>())
            config.flow.leakFlowWithoutDemandTimeout = flw["leakFlowWithoutDemandTimeout"];
        if (flw["leakNoFlowTimeout"].is<int>())
            config.flow.leakNoFlowTimeout = flw["leakNoFlowTimeout"];
        if (flw["minFlowThreshold"].is<float>())
            config.flow.minFlowThreshold = flw["minFlowThreshold"];

        if (config.flow.pin != oldPin || config.flow.enabled != oldEnabled) {
            reinitFlowSensor();
        }
    }

    requestSaveConfig();
    request->send(200, "application/json", "{\"status\":true}");
}

// MARK: POST /api/settings/wifi
static void handlePostWifiBody(AsyncWebServerRequest* request, JsonDocument& doc) {
    String ssid = doc["ssid"] | "";
    String pw   = doc["password"] | "";

    if (ssid.isEmpty()) {
        request->send(400, "application/json", "{\"status\":false,\"message\":\"SSID required\"}");
        return;
    }

    bool ok = WiFiPortal::setCredentials(ssid, pw);
    if (ok) {
        config.network.ssid = ssid;
        requestSaveConfig();
        String resp = "{\"status\":true,\"ip\":\"" + WiFi.localIP().toString() + "\"}";
        request->send(200, "application/json", resp);
    } else {
        request->send(200, "application/json",
                      "{\"status\":false,\"message\":\"Connection failed\"}");
    }
}

// MARK: GET /api/settings/wifi/scan
static void handleWifiScan(AsyncWebServerRequest* request) {
    int n = WiFi.scanComplete();
    if (n == WIFI_SCAN_FAILED) {
        println("Starting asynchronous WiFi scan...");
        WiFi.scanNetworks(true, true);  // Async scan, show hidden
        request->send(200, "application/json", "{\"status\":\"scanning\"}");
        return;
    }
    if (n == WIFI_SCAN_RUNNING) {
        request->send(200, "application/json", "{\"status\":\"scanning\"}");
        return;
    }
    printFormatted("WiFi scan completed, found %d networks.\n", n);
    String json = WiFiPortal::getScanResultsJson();  // gets results and deletes scan
    request->send(200, "application/json", json);
}

// MARK: POST /api/emergencystop
static void handleEmergencyStop(AsyncWebServerRequest* request) {
    handleEmergency();
    request->send(200, "application/json", "{\"status\":true}");
}

// MARK: POST /api/emergencyrelease
static void handleEmergencyRelease(AsyncWebServerRequest* request) {
    releaseEmergency();
    request->send(200, "application/json", "{\"status\":true}");
}

// MARK: GET /api/system
static void handleGetSystemInfo(AsyncWebServerRequest* request) {
    JsonDocument doc;
    doc["version"]    = config.VERSION;
    doc["ip"]         = WiFi.localIP().toString();
    doc["mac"]        = WiFi.macAddress();
    doc["subnet"]     = WiFi.subnetMask().toString();
    doc["ssid"]       = WiFi.SSID();
    doc["gateway"]    = WiFi.gatewayIP().toString();
    doc["rssi"]       = WiFi.RSSI();
    doc["hostname"]   = config.network.hostname;
    doc["apName"]     = config.network.apName;
    doc["chipId"]     = String((uint32_t)ESP.getEfuseMac(), HEX);
    doc["chipModel"]  = String(ESP.getChipModel()) + " (Revision " + String(ESP.getChipRevision()) +
                        ", " + String(ESP.getChipCores()) + " Cores)";
    doc["flashSize"]  = ESP.getFlashChipSize() / 1024;
    doc["flashSpeed"] = ESP.getFlashChipSpeed() / 1000000;

    FlashMode_t mode = ESP.getFlashChipMode();
    String fMode     = "unknown";
    switch (mode) {
        case FM_QIO:
            fMode = "QIO";
            break;
        case FM_QOUT:
            fMode = "QOUT";
            break;
        case FM_DIO:
            fMode = "DIO";
            break;
        case FM_DOUT:
            fMode = "DOUT";
            break;
        default:
            fMode = "unknown";
            break;
    }
    doc["flashMode"] = fMode;

    doc["sketchSize"]   = ESP.getSketchSize() / 1024;
    doc["freeSpace"]    = ESP.getFreeSketchSpace() / 1024;
    doc["heapSize"]     = ESP.getHeapSize() / 1024;
    doc["freeHeap"]     = ESP.getFreeHeap() / 1024;
    doc["minFreeHeap"]  = ESP.getMinFreeHeap() / 1024;
    doc["maxAllocHeap"] = ESP.getMaxAllocHeap() / 1024;
    doc["cpuFreq"]      = ESP.getCpuFreqMHz();

    float cpuTempRaw = temperatureRead();
    doc["cpuTemp"]   = isnan(cpuTempRaw) ? 0.0f : cpuTempRaw;

    esp_reset_reason_t reason = esp_reset_reason();
    String rReason            = "unknown";
    switch (reason) {
        case ESP_RST_POWERON:
            rReason = "poweron";
            break;
        case ESP_RST_EXT:
            rReason = "ext";
            break;
        case ESP_RST_SW:
            rReason = "sw";
            break;
        case ESP_RST_PANIC:
            rReason = "panic";
            break;
        case ESP_RST_INT_WDT:
        case ESP_RST_TASK_WDT:
        case ESP_RST_WDT:
            rReason = "wdt";
            break;
        case ESP_RST_DEEPSLEEP:
            rReason = "deepsleep";
            break;
        case ESP_RST_BROWNOUT:
            rReason = "brownout";
            break;
        default:
            rReason = "unknown";
            break;
    }
    doc["resetReason"] = rReason;

    doc["sdkVersion"] = ESP.getSdkVersion();

    // Filesystem info
    size_t totalBytes = LittleFS.totalBytes();
    size_t usedBytes  = LittleFS.usedBytes();
    doc["fsTotal"]    = totalBytes / 1024;
    doc["fsUsed"]     = usedBytes / 1024;

    // Uptime
    unsigned long ms   = millis();
    unsigned long sec  = ms / 1000;
    unsigned long min  = sec / 60;
    unsigned long hr   = min / 60;
    unsigned long days = hr / 24;
    char uptime[32];
    snprintf(uptime, sizeof(uptime), "%lud %02lu:%02lu:%02lu", days, hr % 24, min % 60, sec % 60);
    doc["uptime"] = uptime;

    doc["mqttConnected"] = MQTTClient::isConnected();

    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: POST /restart
static void handleRestart(AsyncWebServerRequest* request) {
    request->send(200, "application/json", "{\"status\":true}");
    pendingReboot   = true;
    rebootRequestMs = millis();
}

// MARK: POST /reset
static void handleReset(AsyncWebServerRequest* request) {
    resetConfig();
    request->send(200, "application/json", "{\"status\":true}");
    pendingReboot   = true;
    rebootRequestMs = millis();
}

// MARK: GET /download
static void handleDownload(AsyncWebServerRequest* request) {
    request->send(LittleFS, configFilePath, "application/json", true);
}

// MARK: POST /upload
// (Safe Config Upload with schema validation)
static void handleUpload(AsyncWebServerRequest* request, const String& filename, size_t index,
                         uint8_t* data, size_t len, bool final) {
    static File uploadFile;
    if (index == 0) {
        uploadFile = LittleFS.open("/config_temp.json", "w");
    }
    if (uploadFile) {
        uploadFile.write(data, len);
    }
    if (final) {
        if (uploadFile) uploadFile.close();

        // Validate temporary file before applying
        File tempFile = LittleFS.open("/config_temp.json", "r");
        bool valid    = false;
        if (tempFile) {
            JsonDocument doc;
            DeserializationError err = deserializeJson(doc, tempFile);
            tempFile.close();
            if (!err && (!doc["channels"].isNull() || !doc["sys"].isNull() ||
                         !doc["network"].isNull() || !doc["version"].isNull())) {
                valid = true;
            }
        }

        if (valid) {
            LittleFS.remove(configFilePath);
            LittleFS.rename("/config_temp.json", configFilePath);
            loadConfig(configFilePath);
            reinitChannelPins();
            initSensors();
            reinitFlowSensor();
            println("Configuration successfully imported, validated, and applied.");
            request->send(200, "application/json", "{\"status\":true}");
        } else {
            LittleFS.remove("/config_temp.json");
            println(
                "Configuration upload rejected: Invalid JSON or unrecognized configuration "
                "schema.");
            request->send(400, "application/json",
                          "{\"status\":false,\"error\":\"Invalid configuration file\"}");
        }
    }
}

// MARK: POST /api/flow/reset
static void handleResetFlow(AsyncWebServerRequest* request) {
    bool resetTotal =
        request->hasParam("resetTotal") && request->getParam("resetTotal")->value() == "true";
    resetFlowCounters(resetTotal);
    request->send(200, "application/json", "{\"status\":true}");
}

// MARK: POST /api/weather/refresh
static void handleWeatherRefresh(AsyncWebServerRequest* request) {
    getWeatherUpdateNow();
    JsonDocument doc;
    doc["rain"]         = calculatedRain;
    doc["rainForecast"] = rainForecast;
    doc["sunsetTime"]   = sunsetTime;
    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: GET /api/log
static void handleGetLog(AsyncWebServerRequest* request) {
    JsonDocument doc;
    JsonArray arr = doc["entries"].to<JsonArray>();

    int limit = config.sys.maxLogEntries;
    if (limit < 1) limit = 20;
    if (limit > MAX_LOG_ENTRIES) limit = MAX_LOG_ENTRIES;
    int countToShow = config.logCount < limit ? config.logCount : limit;

    // Output log entries in chronological order
    for (int i = 0; i < countToShow; i++) {
        int idx = (config.logHead - countToShow + i + MAX_LOG_ENTRIES) % MAX_LOG_ENTRIES;
        const WateringLogEntry& e = config.log[idx];
        JsonObject entry          = arr.add<JsonObject>();
        entry["date"]             = e.date;
        entry["start"]            = convertTimeToString(e.startTime);
        entry["end"]              = convertTimeToString(e.endTime);
        if (e.channelIndex == -1) {
            entry["channel"] = "EMERGENCY_ACT";
        } else if (e.channelIndex == -2) {
            entry["channel"] = "EMERGENCY_REL";
        } else {
            entry["channel"] = (e.channelIndex >= 0 && e.channelIndex < config.channelCount)
                                   ? config.channels[e.channelIndex].name
                                   : "?";
        }
        entry["duration"]     = e.durationMinutes;
        const char* origins[] = {"Manual", "Timer", "Timetable", "Web", "Button", "MQTT"};
        int oIdx              = e.origin;
        entry["origin"]       = origins[oIdx < 6 ? oIdx : 0];
    }
    doc["count"] = countToShow;
    String response;
    serializeJson(doc, response);
    request->send(200, "application/json", response);
}

// MARK: POST /api/log/clear
static void handleClearLog(AsyncWebServerRequest* request) {
    config.logCount = 0;
    config.logHead  = 0;
    println("Log cleared");
    request->send(200, "application/json", "{\"status\":\"ok\"}");
}

// MARK: Reboot checker (call from loop)
void checkReboot() {
    if (pendingReboot && (millis() - rebootRequestMs > 1500)) {
        println("Rebooting...");
        ESP.restart();
    }
}

// MARK: Setup all routes
void setupWebServerRoutes() {
    // WebSerial SSE Handler (registered FIRST to prioritize connections)
    sse.onConnect([](AsyncEventSourceClient* client) {
        if (client->client() != nullptr) {
            Serial.printf("WebSerial client connected from %s\n",
                          client->client()->remoteIP().toString().c_str());
        }
        client->send("ping", NULL, millis(), 1000);
    });
    server.addHandler(&sse);

    // Status & Dashboard
    server.on("/api/status", HTTP_GET, handleGetStatus);

    // Channels
    server.on("/api/channels", HTTP_GET, handleGetChannels);
    server.on(
        "/api/channels", HTTP_POST, [](AsyncWebServerRequest* r) {}, NULL,
        [](AsyncWebServerRequest* r, uint8_t* d, size_t l, size_t i, size_t t) {
            handleJsonBody(r, d, l, i, t, handlePostChannelsBody);
        });

    server.on("/api/channeltoggle", HTTP_GET, handleToggleChannel);

    // Sensors
    server.on("/api/sensors/calibrate", HTTP_GET, handleCalibrateSensor);
    server.on("/api/sensors/heater", HTTP_GET, handleGetSensorHeater);
    server.on(
        "/api/sensors/heater", HTTP_POST, [](AsyncWebServerRequest* r) {}, NULL,
        [](AsyncWebServerRequest* r, uint8_t* d, size_t l, size_t i, size_t t) {
            handleJsonBody(r, d, l, i, t, handlePostSensorHeaterBody);
        });
    server.on("/api/sensors", HTTP_GET, handleGetSensors);
    server.on(
        "/api/sensors", HTTP_POST, [](AsyncWebServerRequest* r) {}, NULL,
        [](AsyncWebServerRequest* r, uint8_t* d, size_t l, size_t i, size_t t) {
            handleJsonBody(r, d, l, i, t, handlePostSensorsBody);
        });

    // Pins
    server.on("/api/pins", HTTP_GET, handleGetPins);

    // Timer
    server.on("/api/timer", HTTP_GET, handleGetTimer);
    server.on(
        "/api/timer", HTTP_POST, [](AsyncWebServerRequest* r) {}, NULL,
        [](AsyncWebServerRequest* r, uint8_t* d, size_t l, size_t i, size_t t) {
            handleJsonBody(r, d, l, i, t, handlePostTimerBody);
        });
    server.on("/api/timerstart", HTTP_GET, [](AsyncWebServerRequest* r) {
        // Allow GET for simple start from frontend
        JsonDocument doc;
        handleStartTimerBody(r, doc);
    });
    server.on(
        "/api/timerstart", HTTP_POST, [](AsyncWebServerRequest* r) {}, NULL,
        [](AsyncWebServerRequest* r, uint8_t* d, size_t l, size_t i, size_t t) {
            handleJsonBody(r, d, l, i, t, handleStartTimerBody);
        });
    server.on("/api/stop", HTTP_GET, handleStopAll);
    server.on("/api/stop", HTTP_POST, handleStopAll);

    // Timetable
    server.on("/api/timetable", HTTP_GET, handleGetTimetable);
    server.on(
        "/api/timetable", HTTP_POST, [](AsyncWebServerRequest* r) {}, NULL,
        [](AsyncWebServerRequest* r, uint8_t* d, size_t l, size_t i, size_t t) {
            handleJsonBody(r, d, l, i, t, handlePostTimetableBody);
        });

    // Settings
    server.on("/api/settings", HTTP_GET, handleGetSettings);
    server.on(
        "/api/settings", HTTP_POST, [](AsyncWebServerRequest* r) {}, NULL,
        [](AsyncWebServerRequest* r, uint8_t* d, size_t l, size_t i, size_t t) {
            handleJsonBody(r, d, l, i, t, handlePostSettingsBody);
        });

    server.on(
        "/api/settingswifi", HTTP_POST, [](AsyncWebServerRequest* r) {}, NULL,
        [](AsyncWebServerRequest* r, uint8_t* d, size_t l, size_t i, size_t t) {
            handleJsonBody(r, d, l, i, t, handlePostWifiBody);
        });
    server.on("/api/settingswifiscan", HTTP_GET, handleWifiScan);

    // Auto-mode toggle (dashboard)
    server.on("/api/automodetoggle", HTTP_GET, handleToggleAutoMode);

    // Emergency
    server.on("/api/emergencystop", HTTP_POST, handleEmergencyStop);
    server.on("/api/emergencystop", HTTP_GET, handleEmergencyStop);
    server.on("/api/emergencyrelease", HTTP_POST, handleEmergencyRelease);
    server.on("/api/emergencyrelease", HTTP_GET, handleEmergencyRelease);

    // Weather
    server.on("/api/weatherrefresh", HTTP_POST, handleWeatherRefresh);
    server.on("/api/weatherrefresh", HTTP_GET, handleWeatherRefresh);

    // Watering Log
    server.on("/api/log", HTTP_GET, handleGetLog);
    server.on("/api/log/clear", HTTP_POST, handleClearLog);
    server.on("/api/log/clear", HTTP_GET, handleClearLog);

    // System
    server.on("/api/system", HTTP_GET, handleGetSystemInfo);
    server.on(
        "/api/time", HTTP_POST, [](AsyncWebServerRequest* request) {}, NULL,
        [](AsyncWebServerRequest* request, uint8_t* data, size_t len, size_t index, size_t total) {
            JsonDocument doc;
            DeserializationError error = deserializeJson(doc, data, len);
            if (error) {
                request->send(400, "application/json", "{\"error\":\"Invalid JSON\"}");
                return;
            }
            if (WiFi.status() == WL_CONNECTED) {
                println(
                    "API Time Sync: WiFi is connected. Attempting NTP synchronization first...");
                if (syncTimeWithNTP()) {
                    request->send(200, "application/json", "{\"success\":true,\"source\":\"ntp\"}");
                    return;
                }
            }
            if (doc["epoch"].is<uint32_t>()) {
                uint32_t epoch = doc["epoch"].as<uint32_t>();
                setManualTime(epoch);
                request->send(200, "application/json", "{\"success\":true,\"source\":\"manual\"}");
            } else {
                request->send(400, "application/json", "{\"error\":\"Missing epoch\"}");
            }
        });
    server.on("/restart", HTTP_POST, handleRestart);
    server.on("/restart", HTTP_GET, handleRestart);
    server.on("/reset", HTTP_POST, handleReset);
    server.on("/reset", HTTP_GET, handleReset);
    server.on("/download", HTTP_GET, handleDownload);
    server.on("/api/flow/reset", HTTP_POST, handleResetFlow);
    server.on("/api/flow/reset", HTTP_GET, handleResetFlow);
    server.on(
        "/upload", HTTP_POST, [](AsyncWebServerRequest* r) { /* handled in upload callback */ },
        handleUpload);

    // Standalone Serial Console
    server.on("/serial", HTTP_GET, [](AsyncWebServerRequest* request) {
        if (LittleFS.exists("/serial.html.gz")) {
            AsyncWebServerResponse* response =
                request->beginResponse(LittleFS, "/serial.html.gz", "text/html");
            response->addHeader("Content-Encoding", "gzip");
            request->send(response);
        } else {
            request->send(LittleFS, "/serial.html", "text/html");
        }
    });

    // OTA & WebSerial
    server.on("/update", HTTP_GET, [](AsyncWebServerRequest* request) {
        if (LittleFS.exists("/update.html.gz")) {
            AsyncWebServerResponse* response =
                request->beginResponse(LittleFS, "/update.html.gz", "text/html");
            response->addHeader("Content-Encoding", "gzip");
            request->send(response);
        } else {
            request->send(LittleFS, "/update.html", "text/html");
        }
    });
    server.on(
        "/update", HTTP_POST,
        [](AsyncWebServerRequest* request) {
            bool shouldReboot = !Update.hasError();
            AsyncWebServerResponse* response =
                request->beginResponse(200, "text/plain", shouldReboot ? "OK" : "FAIL");
            response->addHeader("Connection", "close");
            request->send(response);
            if (!shouldReboot) {
                otaInProgress = false;
            }
            if (shouldReboot) {
                pendingReboot   = true;
                rebootRequestMs = millis();
            }
        },
        [](AsyncWebServerRequest* request, String filename, size_t index, uint8_t* data, size_t len,
           bool final) {
            if (!index) {
                otaInProgress = true;
                int cmd       = U_FLASH;
                if (filename.indexOf("littlefs") >= 0 || filename.indexOf("spiffs") >= 0 ||
                    (request->hasParam("type") &&
                     request->getParam("type")->value() == "filesystem")) {
                    cmd = U_SPIFFS;
                }
                otaKeepConfig = !request->hasParam("keep_config") ||
                                (request->getParam("keep_config")->value() != "0");
                if (cmd == U_SPIFFS && otaKeepConfig) {
                    File f = LittleFS.open("/config.json", "r");
                    if (f) {
                        otaConfigBackup = f.readString();
                        f.close();
                        Serial.printf(
                            "OTA: Backed up config.json (%u bytes) into RAM before filesystem "
                            "flash\n",
                            otaConfigBackup.length());
                    } else {
                        otaConfigBackup = "";
                    }
                    LittleFS.end();
                }
                if (!Update.begin(UPDATE_SIZE_UNKNOWN, cmd)) {
                    Update.printError(Serial);
                    otaInProgress = false;
                } else {
                    Serial.printf("OTA Update Start: %s (Type: %s, KeepConfig: %s)\n",
                                  filename.c_str(), cmd == U_SPIFFS ? "Filesystem" : "Firmware",
                                  otaKeepConfig ? "true" : "false");
                }
            }
            if (!Update.hasError()) {
                if (Update.write(data, len) != len) {
                    Update.printError(Serial);
                    otaInProgress = false;
                }
            } else {
                otaInProgress = false;
            }
            if (final) {
                if (Update.end(true)) {
                    Serial.printf("OTA Update Success: %u bytes.\n", index + len);
                    if (otaKeepConfig && otaConfigBackup.length() > 0) {
                        if (LittleFS.begin()) {
                            JsonDocument newDoc;
                            File newF = LittleFS.open("/config.json", "r");
                            if (newF) {
                                deserializeJson(newDoc, newF);
                                newF.close();
                            }
                            JsonDocument userDoc;
                            DeserializationError err = deserializeJson(userDoc, otaConfigBackup);
                            if (!err) {
                                if (newDoc.is<JsonObject>() && userDoc.is<JsonObject>()) {
                                    mergeJsonObjects(newDoc.as<JsonObject>(),
                                                     userDoc.as<JsonObjectConst>());
                                    File outF = LittleFS.open("/config.json", "w");
                                    if (outF) {
                                        serializeJson(newDoc, outF);
                                        outF.close();
                                        Serial.println(
                                            "OTA: Successfully restored and merged config.json to "
                                            "LittleFS!");
                                    } else {
                                        Serial.println(
                                            "OTA: Failed to open /config.json for writing!");
                                    }
                                } else {
                                    File outF = LittleFS.open("/config.json", "w");
                                    if (outF) {
                                        outF.print(otaConfigBackup);
                                        outF.close();
                                        Serial.println(
                                            "OTA: Restored raw config.json to LittleFS!");
                                    }
                                }
                            } else {
                                Serial.printf("OTA: Failed to parse backed up config JSON: %s\n",
                                              err.c_str());
                            }
                            LittleFS.end();
                        } else {
                            Serial.println("OTA: LittleFS.begin() failed after flash!");
                        }
                    }
                } else {
                    Update.printError(Serial);
                }
                otaConfigBackup = "";
                otaInProgress   = false;
            }
        });

    // Static files (MUST be LAST - acts as catch-all)
    server.serveStatic("/", LittleFS, "/").setDefaultFile("index.html");

    println("Web server routes registered");
}
