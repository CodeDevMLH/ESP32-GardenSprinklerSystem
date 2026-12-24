#ifndef CONFIG_H
#define CONFIG_H

#include <Arduino.h>

// Limits
static const int MAX_CHANNELS          = 9;
static const int MAX_SENSORS           = 6;
static const int MAX_LOG_ENTRIES       = 60;
static const int MAX_SCHEDULES         = 12;
static const int DEFAULT_CHANNEL_COUNT = 4;  // 3 valves + 1 pump

// Channel types
enum class ChannelType : uint8_t { Valve = 0, Pump = 1, Action = 2 };

struct ChannelConfig {
    String name;  // User-defined label, e.g. "Nord", "Süd"
    ChannelType type;
    int relayPin;   // GPIO for relay, -1 = not assigned
    int buttonPin;  // GPIO for physical button, -1 = none
    int ledPin;     // GPIO for status LED, -1 = none
    bool enabled;
    int maxRunTime;        // Safety cutoff in minutes
    int pumpChannelIndex;  // Which pump channel this valve uses (-1 = none / self is pump)
};

// Sensor types
enum class SensorType : uint8_t {
    NONE            = 0,
    DHT11           = 1,
    DHT22           = 2,
    SHT3X           = 3,  // SHT30, SHT31, SHT35
    SHT4X           = 4,  // SHT40, SHT41, SHT45
    BME280          = 5,
    SOIL_ANALOG     = 6,
    SOIL_CAPACITIVE = 7,
    DS18B20         = 8,
    RAIN_ANALOG     = 9,
    RAIN_DIGITAL    = 10
};

struct SensorConfig {
    SensorType type;
    int dataPin;     // GPIO for data/analog read, -1 = I2C default
    int powerPin;    // GPIO to power sensor on demand, -1 = always on
    int i2cAddress;  // For I2C sensors, -1 = use library default
    bool enabled;
    String name;   // User label, e.g. "Temperatur/Feuchte"
    int soilMin;   // Calibration dry value, default 4095
    int soilMax;   // Calibration wet value, default 0
    float offset;  // General offset (soil moisture %, rain %, or single-value offset), default 0.0
    float tempOffset;      // Temperature offset in °C, default 0.0
    float humidityOffset;  // Humidity offset in %, default 0.0
    float pressureOffset;  // Pressure offset in hPa, default 0.0
    // SHT Heater & De-condensation
    bool heaterAutoEnabled;  // Enable automatic de-condensation, default false
    int heaterMode;          // 0 = Schedule, 1 = Threshold, 2 = Both
    int heaterTime;          // HHMM scheduled time (default 04:00 = 400)
    int heaterDuration;      // Duration in seconds (default 10s, range 2-60s)
    int heaterThreshold;     // Humidity threshold in % (default 95%)
    int heaterCooldown;      // Lockout / cooldown between auto-heats in minutes (default 120)
};

// Network
struct NetworkConfig {
    String ssid;  // Current/last connected SSID (informational)
    String hostname;
    String apName;
    String apPassword;  // Password for the AP setup portal (min 8 chars, empty for open)
    // WiFi password is NOT stored here - kept in ESP32 NVS via WiFi.begin()
};

// Weather
struct WeatherConfig {
    bool enabled;           // Whether weather features are enabled
    bool showForecast;      // Whether to display weather forecast on dashboard
    String weatherChannel;  // "openweather", "open-meteo", "weatherapi"
    String weatherModel;    // Specific forecast model, e.g. "best_match", "icon_d2", "ecmwf_ifs025"
    String apiKey;
    float latitude;
    float longitude;
    int durationPast;      // hours to look back for rain
    int durationForecast;  // hours to look ahead for rain
};

// Timer
struct TimerConfig {
    int duration;                        // Default duration in minutes
    int time;                            // Scheduled start time HHMM, -1 = immediate
    bool timeEnabled;                    // Whether scheduled start is active
    bool allChannels;                    // Run all selected channels sequentially
    int selectedChannels[MAX_CHANNELS];  // Channel indices to run, -1 = skip
};

// Timetable (Schedules)
struct ScheduleConfig {
    bool enabled;
    bool activeDays[7];           // 0=Monday ... 6=Sunday
    int onTime;                   // Start time HHMM, -1 = not set
    int durations[MAX_CHANNELS];  // Duration per channel in minutes, 0 = skip
};

// Automation
struct AutomationConfig {
    bool automaticMode;
    bool precipitationMode;
    bool precipitationModeForecast;
    bool precipitationProbabilityModeForecast;
    float precipitationAmount;
    float precipitationAmountForecast;
    int precipitationProbabilityForecast;
    bool mentionSunset;
    // Soil moisture automation
    bool soilMoistureMode;      // Skip watering if soil wet enough
    int soilMoistureThreshold;  // 0-100%, skip if above
    // Frost protection
    bool frostProtection;                 // Don't water if temp < threshold
    float frostTemperature;               // Default: 3.0°C
    bool waterRestrictionEnabled;         // Default: false
    int waterRestrictionStartTime;        // Default: 1100
    int waterRestrictionEndTime;          // Default: 1700
    float waterRestrictionTempThreshold;  // Default: 27.0
    bool waterRestrictionAbortActive;     // Option A vs Option B
    int waterRestrictionTempSource;       // -2 = Weather, -1 = Auto, 0..3 = sensor index
    bool waterRestrictionWarnManual;  // Default: false (warn before manual watering during active
                                      // restriction)
    bool frostValveProtection;        // Open valves (no pump) to prevent freeze
    // Rain sensor
    int rainSensorPin;          // Deprecated: use rainSensorIndex
    bool rainSensorActiveHigh;  // Deprecated: use sensor logic
    bool useRainSensor;         // Enable rain sensor check
    int rainSensorIndex;        // Index in config.sensors
    int rainSensorThreshold;    // Rain sensor threshold 0-100%, default 10%
    int soilSensorIndex;        // Index in config.sensors
    // Advanced Watering Logic
    int channelDelay;            // Pause between channels in seconds
    int seasonalAdjust;          // Multiplier for durations in % (default 100)
    int pumpLeadTime;            // Seconds pump starts before valve
    int pumpLagTime;             // Seconds pump runs after valve closes
    bool stopValvesOnPumpStop;   // Default: true
    bool startPumpOnValveStart;  // Default: true
    bool synchronousWatering;    // Default: false (true = all active channels run simultaneously)
};

// Watering origin / trigger source
enum class WateringOrigin : uint8_t {
    None      = 0,  // Legacy / Generic manual
    Timer     = 1,  // Quick timer sequence
    Timetable = 2,  // Automated weekly schedule
    Web       = 3,  // Manual toggle via Web UI
    Button    = 4,  // Physical hardware button / switch
    Mqtt      = 5   // MQTT / Home Assistant command
};

// Watering log entry
struct WateringLogEntry {
    int date;       // YYYYMMDD
    int startTime;  // HHMM
    int endTime;    // HHMM
    int channelIndex;
    int durationMinutes;
    uint8_t origin;  // 0=Manual/Legacy, 1=Timer, 2=Timetable, 3=Web, 4=Button, 5=MQTT
};

// MQTT
struct MQTTConfig {
    bool enabled;
    String server;
    int port;
    String user;
    String password;
    String topicPrefix;  // e.g. "garden/sprinkler"
    bool homeAssistantDiscovery;
};

// System Settings
struct SystemSettingsConfig {
    bool autoRebootEnabled;
    int autoRebootTime;  // HHMM
    int maxLogEntries;   // Maximum recent log entries to show / keep (up to MAX_LOG_ENTRIES)
    bool buttonLock;     // Lock physical buttons (ignore manual toggles completely)
    bool statusLedEnabled;
    int statusLedPin;
    bool offlineMode;  // Whether persistent offline AP mode is active
    String appName;
    String ntpServer;
    String timezone;  // POSIX TZ string, e.g. "CET-1CEST,M3.5.0/2,M10.5.0/3"
};

// Flow sensor & leak detection
struct FlowSensorConfig {
    bool enabled;
    int pin;
    float pulsesPerLiter;
    bool leakDetection;                // Detect leak / pipe burst (unintended flow without demand)
    bool dryRunProtection;             // Detect dry run (pump active without flow)
    int leakFlowWithoutDemandTimeout;  // seconds of continuous flow with 0 valves open -> leak /
                                       // pipe burst
    int leakNoFlowTimeout;   // seconds of 0 flow while pump/valves active -> dry run / blockage
    float minFlowThreshold;  // L/min threshold to register flow
};

// Root config
struct Config {
    const char* VERSION = "2.4.0";

    String language;  // "de" or "en"

    NetworkConfig network;
    WeatherConfig weather;
    AutomationConfig automation;
    TimerConfig timer;
    MQTTConfig mqtt;
    SystemSettingsConfig sys;
    FlowSensorConfig flow;

    int channelCount;  // Active channel count (1-6)
    ChannelConfig channels[MAX_CHANNELS];

    int sensorCount;
    SensorConfig sensors[MAX_SENSORS];

    ScheduleConfig schedules[MAX_SCHEDULES];

    // Watering log (ring buffer, not persisted - lives in RAM)
    WateringLogEntry log[MAX_LOG_ENTRIES];
    int logCount = 0;
    int logHead  = 0;  // Next write position
};

#endif  // CONFIG_H
