#include "configuration.h"

Config config;
const char* configFilePath = "/config.json";

// MARK: Debounced save
namespace {
constexpr unsigned long CONFIG_SAVE_DEBOUNCE_MS       = 3000UL;
constexpr unsigned long CONFIG_SAVE_FORCE_INTERVAL_MS = 60000UL;
bool configDirty                                      = false;
unsigned long lastConfigChangeMs                      = 0UL;
unsigned long lastConfigPersistMs                     = 0UL;
}  // namespace

// MARK: Type name helpers
const char* channelTypeName(ChannelType type) {
    switch (type) {
        case ChannelType::Valve:
            return "valve";
        case ChannelType::Pump:
            return "pump";
        case ChannelType::Action:
            return "action";
        default:
            return "valve";
    }
}

ChannelType channelTypeFromInt(int v) {
    switch (v) {
        case 1:
            return ChannelType::Pump;
        case 2:
            return ChannelType::Action;
        default:
            return ChannelType::Valve;
    }
}

const char* sensorTypeName(SensorType type) {
    switch (type) {
        case SensorType::NONE:
            return "none";
        case SensorType::DHT11:
            return "DHT11";
        case SensorType::DHT22:
            return "DHT22";
        case SensorType::SHT3X:
            return "SHT3x";
        case SensorType::SHT4X:
            return "SHT4x";
        case SensorType::BME280:
            return "BME280";
        case SensorType::SOIL_ANALOG:
            return "SOIL_ANALOG";
        case SensorType::SOIL_CAPACITIVE:
            return "SOIL_CAPACITIVE";
        case SensorType::DS18B20:
            return "DS18B20";
        case SensorType::RAIN_ANALOG:
            return "RAIN_ANALOG";
        case SensorType::RAIN_DIGITAL:
            return "RAIN_DIGITAL";
        default:
            return "none";
    }
}

// MARK: Save config
bool saveConfig(const char* path) {
    JsonDocument doc;

    doc["version"]  = config.VERSION;
    doc["language"] = config.language;

    // Network
    JsonObject net    = doc["network"].to<JsonObject>();
    net["ssid"]       = config.network.ssid;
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

    // Channels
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

    // Sensors
    doc["sensorCount"] = config.sensorCount;
    JsonArray sArr     = doc["sensors"].to<JsonArray>();
    for (int i = 0; i < config.sensorCount; i++) {
        JsonObject s           = sArr.add<JsonObject>();
        s["type"]              = static_cast<int>(config.sensors[i].type);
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
    }

    // Schedules
    JsonArray schedArr = doc["schedules"].to<JsonArray>();
    for (int sIdx = 0; sIdx < MAX_SCHEDULES; sIdx++) {
        JsonObject sch = schedArr.add<JsonObject>();
        sch["enabled"] = config.schedules[sIdx].enabled;
        sch["onTime"]  = config.schedules[sIdx].onTime;
        JsonArray dArr = sch["activeDays"].to<JsonArray>();
        for (int d = 0; d < 7; d++) {
            dArr.add(config.schedules[sIdx].activeDays[d]);
        }
        JsonArray dur = sch["durations"].to<JsonArray>();
        for (int c = 0; c < MAX_CHANNELS; c++) {
            dur.add(config.schedules[sIdx].durations[c]);
        }
    }

    // MQTT
    JsonObject mqt                = doc["mqtt"].to<JsonObject>();
    mqt["enabled"]                = config.mqtt.enabled;
    mqt["server"]                 = config.mqtt.server;
    mqt["port"]                   = config.mqtt.port;
    mqt["user"]                   = config.mqtt.user;
    mqt["password"]               = config.mqtt.password;
    mqt["topicPrefix"]            = config.mqtt.topicPrefix;
    mqt["homeAssistantDiscovery"] = config.mqtt.homeAssistantDiscovery;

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

    // Flow sensor
    JsonObject flowObj                      = doc["flow"].to<JsonObject>();
    flowObj["enabled"]                      = config.flow.enabled;
    flowObj["pin"]                          = config.flow.pin;
    flowObj["pulsesPerLiter"]               = config.flow.pulsesPerLiter;
    flowObj["leakDetection"]                = config.flow.leakDetection;
    flowObj["dryRunProtection"]             = config.flow.dryRunProtection;
    flowObj["leakFlowWithoutDemandTimeout"] = config.flow.leakFlowWithoutDemandTimeout;
    flowObj["leakNoFlowTimeout"]            = config.flow.leakNoFlowTimeout;
    flowObj["minFlowThreshold"]             = config.flow.minFlowThreshold;

    // Write to file
    File file = LittleFS.open(path, "w");
    if (!file) {
        println("Failed to open config file for writing");
        return false;
    }
    if (serializeJson(doc, file) == 0) {
        println("Failed to write config to file");
        file.close();
        return false;
    }
    file.close();
    println("Config saved");
    return true;
}

// MARK: Load config
bool loadConfig(const char* path) {
    File file = LittleFS.open(path, "r");
    if (!file) {
        println("Failed to open config file - using defaults");
        resetConfig();
        return false;
    }

    JsonDocument doc;
    DeserializationError error = deserializeJson(doc, file);
    file.close();

    if (error) {
        printFormatted("Failed to parse config: %s - using defaults\n", error.c_str());
        resetConfig();
        return false;
    }

    println("Loading config...");

    config.language = doc["language"] | "en";

    // Network
    config.network.ssid       = doc["network"]["ssid"] | "";
    config.network.hostname   = doc["network"]["hostname"] | "GardenSprinkler";
    config.network.apName     = doc["network"]["apName"] | "GardenSprinkler-Setup";
    config.network.apPassword = doc["network"]["apPassword"] | "Garden123!";

    // Weather
    config.weather.enabled          = doc["weather"]["enabled"] | false;
    config.weather.showForecast     = doc["weather"]["showForecast"] | false;
    config.weather.weatherChannel   = doc["weather"]["weatherChannel"] | "open-meteo";
    config.weather.weatherModel     = doc["weather"]["weatherModel"] | "best_match";
    config.weather.apiKey           = doc["weather"]["apiKey"] | "";
    config.weather.latitude         = doc["weather"]["latitude"] | 52.3759f;
    config.weather.longitude        = doc["weather"]["longitude"] | 9.7320f;
    config.weather.durationPast     = doc["weather"]["durationPast"] | 24;
    config.weather.durationForecast = doc["weather"]["durationForecast"] | 24;

    // Automation
    config.automation.automaticMode     = doc["automation"]["automaticMode"] | false;
    config.automation.precipitationMode = doc["automation"]["precipitationMode"] | false;
    config.automation.precipitationModeForecast =
        doc["automation"]["precipitationModeForecast"] | false;
    config.automation.precipitationProbabilityModeForecast =
        doc["automation"]["precipitationProbabilityModeForecast"] | false;
    config.automation.precipitationAmount = doc["automation"]["precipitationAmount"] | 20.0f;
    config.automation.precipitationAmountForecast =
        doc["automation"]["precipitationAmountForecast"] | 20.0f;
    config.automation.precipitationProbabilityForecast =
        doc["automation"]["precipitationProbabilityForecast"] | 50;
    config.automation.mentionSunset         = doc["automation"]["mentionSunset"] | false;
    config.automation.soilMoistureMode      = doc["automation"]["soilMoistureMode"] | false;
    config.automation.soilMoistureThreshold = doc["automation"]["soilMoistureThreshold"] | 60;
    config.automation.frostProtection       = doc["automation"]["frostProtection"] | false;
    config.automation.frostTemperature      = doc["automation"]["frostTemperature"] | 3.0f;
    config.automation.waterRestrictionEnabled =
        doc["automation"]["waterRestrictionEnabled"] | false;
    config.automation.waterRestrictionStartTime =
        doc["automation"]["waterRestrictionStartTime"] | 1100;
    config.automation.waterRestrictionEndTime = doc["automation"]["waterRestrictionEndTime"] | 1700;
    config.automation.waterRestrictionTempThreshold =
        doc["automation"]["waterRestrictionTempThreshold"] | 27.0f;
    config.automation.waterRestrictionAbortActive =
        doc["automation"]["waterRestrictionAbortActive"] | true;
    config.automation.waterRestrictionTempSource =
        doc["automation"]["waterRestrictionTempSource"] | -1;
    config.automation.waterRestrictionWarnManual =
        doc["automation"]["waterRestrictionWarnManual"] | true;
    config.automation.frostValveProtection  = doc["automation"]["frostValveProtection"] | false;
    config.automation.rainSensorPin         = doc["automation"]["rainSensorPin"] | -1;
    config.automation.rainSensorActiveHigh  = doc["automation"]["rainSensorActiveHigh"] | true;
    config.automation.useRainSensor         = doc["automation"]["useRainSensor"] | false;
    config.automation.rainSensorIndex       = doc["automation"]["rainSensorIndex"] | -1;
    config.automation.rainSensorThreshold   = doc["automation"]["rainSensorThreshold"] | 10;
    config.automation.soilSensorIndex       = doc["automation"]["soilSensorIndex"] | -1;
    config.automation.channelDelay          = doc["automation"]["channelDelay"] | 0;
    config.automation.seasonalAdjust        = doc["automation"]["seasonalAdjust"] | 100;
    config.automation.pumpLeadTime          = doc["automation"]["pumpLeadTime"] | 0;
    config.automation.pumpLagTime           = doc["automation"]["pumpLagTime"] | 0;
    config.automation.stopValvesOnPumpStop  = doc["automation"]["stopValvesOnPumpStop"] | true;
    config.automation.startPumpOnValveStart = doc["automation"]["startPumpOnValveStart"] | true;
    config.automation.synchronousWatering   = doc["automation"]["synchronousWatering"] | false;

    // Timer
    config.timer.duration    = 30;
    config.timer.time        = -1;
    config.timer.timeEnabled = false;
    config.timer.allChannels = false;
    for (int i = 0; i < MAX_CHANNELS; i++) {
        config.timer.selectedChannels[i] = -1;
    }

    // Channels
    config.channelCount = constrain(doc["channelCount"] | DEFAULT_CHANNEL_COUNT, 1, MAX_CHANNELS);
    JsonArray chArr     = doc["channels"].as<JsonArray>();
    for (int i = 0; i < config.channelCount && i < (int)chArr.size(); i++) {
        JsonObject ch = chArr[i];
        config.channels[i].name =
            ch["name"].is<const char*>() ? ch["name"].as<String>() : ("Channel " + String(i + 1));
        config.channels[i].type             = channelTypeFromInt(ch["type"] | 0);
        config.channels[i].relayPin         = ch["relayPin"] | -1;
        config.channels[i].buttonPin        = ch["buttonPin"] | -1;
        config.channels[i].ledPin           = ch["ledPin"] | -1;
        config.channels[i].enabled          = ch["enabled"] | true;
        config.channels[i].maxRunTime       = ch["maxRunTime"] | 180;
        config.channels[i].pumpChannelIndex = ch["pumpChannelIndex"] | -1;
    }

    // Sensors
    config.sensorCount = constrain(doc["sensorCount"] | 0, 0, MAX_SENSORS);
    JsonArray sArr     = doc["sensors"].as<JsonArray>();
    for (int i = 0; i < config.sensorCount && i < (int)sArr.size(); i++) {
        JsonObject s                        = sArr[i];
        config.sensors[i].type              = static_cast<SensorType>(s["type"] | 0);
        config.sensors[i].dataPin           = s["dataPin"] | -1;
        config.sensors[i].powerPin          = s["powerPin"] | -1;
        config.sensors[i].i2cAddress        = s["i2cAddress"] | -1;
        config.sensors[i].enabled           = s["enabled"] | false;
        config.sensors[i].name              = s["name"] | "";
        config.sensors[i].soilMin           = s["soilMin"] | 4095;
        config.sensors[i].soilMax           = s["soilMax"] | 0;
        config.sensors[i].offset            = s["offset"] | 0.0f;
        config.sensors[i].tempOffset        = s["tempOffset"] | (s["offset"] | 0.0f);
        config.sensors[i].humidityOffset    = s["humidityOffset"] | 0.0f;
        config.sensors[i].pressureOffset    = s["pressureOffset"] | 0.0f;
        config.sensors[i].heaterAutoEnabled = s["heaterAutoEnabled"] | false;
        config.sensors[i].heaterMode        = s["heaterMode"] | 0;
        config.sensors[i].heaterTime        = s["heaterTime"] | 400;
        config.sensors[i].heaterDuration    = s["heaterDuration"] | 10;
        config.sensors[i].heaterThreshold   = s["heaterThreshold"] | 95;
        config.sensors[i].heaterCooldown    = s["heaterCooldown"] | 120;
    }

    // Schedules
    if (doc["schedules"].is<JsonArray>()) {
        JsonArray schedArr = doc["schedules"].as<JsonArray>();
        for (int sIdx = 0; sIdx < MAX_SCHEDULES; sIdx++) {
            if (sIdx < (int)schedArr.size()) {
                JsonObject sch                 = schedArr[sIdx];
                config.schedules[sIdx].enabled = sch["enabled"] | false;
                config.schedules[sIdx].onTime  = sch["onTime"] | -1;
                for (int d = 0; d < 7; d++) {
                    config.schedules[sIdx].activeDays[d] = sch["activeDays"][d] | false;
                }
                for (int c = 0; c < MAX_CHANNELS; c++) {
                    config.schedules[sIdx].durations[c] = sch["durations"][c] | 0;
                }
            } else {
                config.schedules[sIdx].enabled = false;
                config.schedules[sIdx].onTime  = -1;
                for (int d = 0; d < 7; d++) config.schedules[sIdx].activeDays[d] = false;
                for (int c = 0; c < MAX_CHANNELS; c++) config.schedules[sIdx].durations[c] = 0;
            }
        }
    }

    // MQTT
    config.mqtt.enabled                = doc["mqtt"]["enabled"] | false;
    config.mqtt.server                 = doc["mqtt"]["server"] | "";
    config.mqtt.port                   = doc["mqtt"]["port"] | 1883;
    config.mqtt.user                   = doc["mqtt"]["user"] | "";
    config.mqtt.password               = doc["mqtt"]["password"] | "";
    config.mqtt.topicPrefix            = doc["mqtt"]["topicPrefix"] | "garden/sprinkler";
    config.mqtt.homeAssistantDiscovery = doc["mqtt"]["homeAssistantDiscovery"] | true;

    // System
    config.sys.autoRebootEnabled = doc["sys"]["autoRebootEnabled"] | false;
    config.sys.autoRebootTime    = doc["sys"]["autoRebootTime"] | 300;
    config.sys.maxLogEntries     = doc["sys"]["maxLogEntries"] | 45;
    config.sys.buttonLock        = doc["sys"]["buttonLock"] | false;
    config.sys.statusLedEnabled  = doc["sys"]["statusLedEnabled"] | true;
    config.sys.statusLedPin      = doc["sys"]["statusLedPin"] | 2;
    config.sys.offlineMode       = doc["sys"]["offlineMode"] | false;
    config.sys.appName           = doc["sys"]["appName"] | "";
    config.sys.ntpServer         = doc["sys"]["ntpServer"] | "pool.ntp.org";
    config.sys.timezone          = doc["sys"]["timezone"] | "CET-1CEST,M3.5.0/2,M10.5.0/3";
    if (config.sys.maxLogEntries < 1) config.sys.maxLogEntries = 10;
    if (config.sys.maxLogEntries > MAX_LOG_ENTRIES) config.sys.maxLogEntries = MAX_LOG_ENTRIES;

    // Flow sensor
    config.flow.enabled                      = doc["flow"]["enabled"] | false;
    config.flow.pin                          = doc["flow"]["pin"] | -1;
    config.flow.pulsesPerLiter               = doc["flow"]["pulsesPerLiter"] | 450.0f;
    config.flow.leakDetection                = doc["flow"]["leakDetection"] | false;
    config.flow.dryRunProtection             = doc["flow"]["dryRunProtection"] | false;
    config.flow.leakFlowWithoutDemandTimeout = doc["flow"]["leakFlowWithoutDemandTimeout"] | 30;
    config.flow.leakNoFlowTimeout            = doc["flow"]["leakNoFlowTimeout"] | 60;
    config.flow.minFlowThreshold             = doc["flow"]["minFlowThreshold"] | 0.2f;

    println("Config loaded");
    return true;
}

// MARK: Reset to defaults
bool resetConfig() {
    config.language = "en";

    // Network
    config.network.ssid       = "";
    config.network.hostname   = "GardenSprinkler";
    config.network.apName     = "GardenSprinkler-Setup";
    config.network.apPassword = "Garden123!";

    // Weather
    config.weather.enabled          = false;
    config.weather.showForecast     = false;
    config.weather.weatherChannel   = "open-meteo";
    config.weather.weatherModel     = "best_match";
    config.weather.apiKey           = "";
    config.weather.latitude         = 52.51859f;
    config.weather.longitude        = 13.37334f;
    config.weather.durationPast     = 24;
    config.weather.durationForecast = 24;

    // Automation
    config.automation.automaticMode                        = false;
    config.automation.precipitationMode                    = false;
    config.automation.precipitationModeForecast            = false;
    config.automation.precipitationProbabilityModeForecast = false;
    config.automation.precipitationAmount                  = 20.0f;
    config.automation.precipitationAmountForecast          = 20.0f;
    config.automation.precipitationProbabilityForecast     = 50;
    config.automation.mentionSunset                        = false;
    config.automation.soilMoistureMode                     = false;
    config.automation.soilMoistureThreshold                = 60;
    config.automation.frostProtection                      = false;
    config.automation.frostTemperature                     = 3.0f;
    config.automation.waterRestrictionEnabled              = false;
    config.automation.waterRestrictionStartTime            = 1100;
    config.automation.waterRestrictionEndTime              = 1700;
    config.automation.waterRestrictionTempThreshold        = 27.0f;
    config.automation.waterRestrictionAbortActive          = true;
    config.automation.waterRestrictionTempSource           = -1;
    config.automation.waterRestrictionWarnManual           = true;
    config.automation.frostValveProtection                 = false;
    config.automation.rainSensorPin                        = -1;
    config.automation.rainSensorActiveHigh                 = true;
    config.automation.useRainSensor                        = false;
    config.automation.rainSensorIndex                      = -1;
    config.automation.rainSensorThreshold                  = 10;
    config.automation.soilSensorIndex                      = -1;
    config.automation.channelDelay                         = 0;
    config.automation.seasonalAdjust                       = 100;
    config.automation.pumpLeadTime                         = 0;
    config.automation.pumpLagTime                          = 0;
    config.automation.stopValvesOnPumpStop                 = true;
    config.automation.startPumpOnValveStart                = true;
    config.automation.synchronousWatering                  = false;

    // Timer
    config.timer.duration    = 30;
    config.timer.time        = -1;
    config.timer.timeEnabled = false;
    config.timer.allChannels = false;
    for (int i = 0; i < MAX_CHANNELS; i++) {
        config.timer.selectedChannels[i] = -1;
    }
    config.timer.selectedChannels[0] = 1;  // Default: first valve selected
    config.timer.selectedChannels[1] = 2;  // Default: second valve selected
    config.timer.selectedChannels[2] = 3;  // Default: third valve selected

    // Default channels: 3 valves + 1 pump (Pump at index 0, Valves at 1-3)
    config.channelCount = 4;
    config.channels[0]  = {"Pumpe", ChannelType::Pump, 17, 34, 23, true, 240, -1};
    config.channels[1]  = {"Kanal 1", ChannelType::Valve, 19, 36, 27, true, 180, 0};
    config.channels[2]  = {"Kanal 2", ChannelType::Valve, 16, 35, 13, true, 180, 0};
    config.channels[3]  = {"Kanal 3", ChannelType::Valve, 18, 39, 32, true, 180, 0};
    for (int i = 4; i < MAX_CHANNELS; i++) {
        config.channels[i] = {"", ChannelType::Valve, -1, -1, -1, false, 180, -1};
    }

    // Default sensors: SHT3x + Soil
    config.sensorCount = 2;
    config.sensors[0]  = {SensorType::SHT3X,
                          -1,
                          -1,
                          0x44,
                          true,
                          "Temperatur/Feuchte",
                          4096,
                          0,
                          0.0f,
                          0.0f,
                          0.0f,
                          0.0f,
                          false,
                          0,
                          400,
                          10,
                          95,
                          120};
    config.sensors[1]  = {SensorType::SOIL_ANALOG,
                          33,
                          -1,
                          -1,
                          true,
                          "Bodenfeuchtigkeit",
                          4096,
                          0,
                          0.0f,
                          0.0f,
                          0.0f,
                          0.0f,
                          false,
                          0,
                          400,
                          10,
                          95,
                          120};
    for (int i = 2; i < MAX_SENSORS; i++) {
        config.sensors[i] = {SensorType::NONE,
                             -1,
                             -1,
                             -1,
                             false,
                             "",
                             4096,
                             0,
                             0.0f,
                             0.0f,
                             0.0f,
                             0.0f,
                             false,
                             0,
                             400,
                             10,
                             95,
                             120};
    }

    // Schedules - all off, 30 min default for first two channels on schedule 0
    for (int sIdx = 0; sIdx < MAX_SCHEDULES; sIdx++) {
        config.schedules[sIdx].enabled = false;
        config.schedules[sIdx].onTime  = -1;
        for (int d = 0; d < 7; d++) {
            config.schedules[sIdx].activeDays[d] = false;
        }
        for (int c = 0; c < MAX_CHANNELS; c++) {
            if (config.channels[c].type == ChannelType::Valve) {
                config.schedules[sIdx].durations[c] = 20;
            } else {
                config.schedules[sIdx].durations[c] = 0;
            }
        }
    }

    // MQTT
    config.mqtt.enabled                = false;
    config.mqtt.server                 = "";
    config.mqtt.port                   = 1883;
    config.mqtt.user                   = "";
    config.mqtt.password               = "";
    config.mqtt.topicPrefix            = "garden/sprinkler";
    config.mqtt.homeAssistantDiscovery = true;

    // System
    config.sys.autoRebootEnabled = false;
    config.sys.autoRebootTime    = 300;    // Default: 03:00
    config.sys.maxLogEntries     = 45;     // Default: 45
    config.sys.buttonLock        = false;  // Default: false
    config.sys.statusLedEnabled  = true;   // Default: true
    config.sys.statusLedPin      = 2;      // Default: GPIO 2
    config.sys.offlineMode       = false;  // Default: false
    config.sys.appName           = "";
    config.sys.ntpServer         = "pool.ntp.org";
    config.sys.timezone          = "CET-1CEST,M3.5.0/2,M10.5.0/3";

    // Flow sensor
    config.flow.enabled                      = false;
    config.flow.pin                          = -1;
    config.flow.pulsesPerLiter               = 450.0f;
    config.flow.leakDetection                = false;
    config.flow.dryRunProtection             = false;
    config.flow.leakFlowWithoutDemandTimeout = 30;
    config.flow.leakNoFlowTimeout            = 60;
    config.flow.minFlowThreshold             = 0.2f;

    flushConfigNow();
    println("Config reset to defaults");
    return true;
}

// Debounced save API
void requestSaveConfig() {
    configDirty        = true;
    lastConfigChangeMs = millis();
}

bool flushConfigNow() {
    bool result       = saveConfig(configFilePath);
    unsigned long now = millis();
    if (result) {
        configDirty         = false;
        lastConfigPersistMs = now;
    } else {
        configDirty        = true;
        lastConfigChangeMs = now;
    }
    return result;
}

void processPendingConfigSave() {
    if (!configDirty) return;

    unsigned long now    = millis();
    bool debounceElapsed = (now - lastConfigChangeMs) >= CONFIG_SAVE_DEBOUNCE_MS;
    bool forceElapsed =
        lastConfigPersistMs != 0UL && (now - lastConfigPersistMs) >= CONFIG_SAVE_FORCE_INTERVAL_MS;

    if (!debounceElapsed && !forceElapsed) return;

    if (saveConfig(configFilePath)) {
        configDirty         = false;
        lastConfigPersistMs = now;
    } else {
        println("Config autosave failed, will retry.");
        lastConfigChangeMs = now;
    }
}
