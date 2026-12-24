# System Type Definitions & Data Model

This document provides a comprehensive overview and reference for all data types, enumerations, configuration structures, and runtime states used in the **ESP32 Smart Garden Irrigation System**. It bridges the C++ firmware definitions ([`src/config.h`](src/config.h), [`src/sensors.h`](src/sensors.h), [`src/watering.h`](src/watering.h), [`src/channels.h`](src/channels.h), [`src/flow_sensor.h`](src/flow_sensor.h)) and the JSON serialization used in [`data/config.json`](data/config.json) and the REST API.

---

## Table of Contents
- [System Type Definitions \& Data Model](#system-type-definitions--data-model)
  - [Table of Contents](#table-of-contents)
  - [System Limits \& Constants](#system-limits--constants)
  - [Channel \& Actuator Types](#channel--actuator-types)
    - [ChannelType (Enum)](#channeltype-enum)
    - [ChannelConfig (Struct)](#channelconfig-struct)
    - [ChannelState (Runtime Struct)](#channelstate-runtime-struct)
  - [Sensor Types \& De-Condensation](#sensor-types--de-condensation)
    - [SensorType (Enum)](#sensortype-enum)
    - [SensorConfig (Struct)](#sensorconfig-struct)
    - [SensorReading (Runtime Struct)](#sensorreading-runtime-struct)
    - [SHT Heater Modes \& Logic](#sht-heater-modes--logic)
  - [Flow Sensor \& Leak Detection](#flow-sensor--leak-detection)
    - [LeakAlert (Enum)](#leakalert-enum)
    - [FlowSensorConfig (Struct)](#flowsensorconfig-struct)
  - [Watering \& Automation Types](#watering--automation-types)
    - [WateringOrigin (Enum)](#wateringorigin-enum)
    - [WateringSubPhase (Enum)](#wateringsubphase-enum)
    - [WateringSequence (Runtime Struct)](#wateringsequence-runtime-struct)
    - [ScheduleConfig (Struct)](#scheduleconfig-struct)
    - [TimerConfig (Struct)](#timerconfig-struct)
    - [AutomationConfig (Struct)](#automationconfig-struct)
    - [WateringLogEntry (Struct)](#wateringlogentry-struct)
  - [Networking, Weather \& Services](#networking-weather--services)
    - [NetworkConfig (Struct)](#networkconfig-struct)
    - [WeatherConfig (Struct)](#weatherconfig-struct)
    - [MQTTConfig (Struct)](#mqttconfig-struct)
    - [SystemSettingsConfig (Struct)](#systemsettingsconfig-struct)
  - [Root Configuration (Config)](#root-configuration-config)
  - [JSON Schema \& REST API Mapping](#json-schema--rest-api-mapping)

---

## System Limits & Constants

Defined in [`src/config.h`](src/config.h):

| Constant | Value | Description |
| :--- | :--- | :--- |
| `MAX_CHANNELS` | `9` | Maximum number of physical channels (valves, pumps, auxiliary actions). |
| `MAX_SENSORS` | `6` | Maximum number of connected physical sensors. |
| `MAX_SCHEDULES` | `12` | Maximum weekly schedule programs. |
| `MAX_LOG_ENTRIES` | `60` | In-memory ring buffer capacity for historical watering runs. |
| `DEFAULT_CHANNEL_COUNT` | `4` | Factory default channel count (3 valves + 1 pump). |

---

## Channel & Actuator Types

### ChannelType (Enum)
Specifies the hardware behavior and pump interlock logic of a channel.

```cpp
enum class ChannelType : uint8_t {
    Valve  = 0, // Solenoid valve (dependent on assigned pump)
    Pump   = 1, // Water pump (master supply)
    Action = 2  // Auxiliary relay (lighting, garden feature, independent)
};
```

| Value | Name | Description |
| :---: | :--- | :--- |
| `0` | `Valve` | Solenoid valve for an irrigation zone. Can automatically start its assigned pump channel when opened. |
| `1` | `Pump` | Water pump. Monitored by dry-run protection and can trigger lead/lag timing. |
| `2` | `Action` | Generic relay switch (e.g., pond pump, garden lighting). Independent of pump interlocks. |

### ChannelConfig (Struct)
Configuration for an individual channel stored in flash (`config.json`).

| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `name` | `String` | `"Kanal N"` (`"Pumpe"` for the default pump) | Human-readable channel label. |
| `type` | `ChannelType` | `Valve` (0) | Actuator role (Valve, Pump, or Action). |
| `relayPin` | `int` | `-1` | ESP32 GPIO pin for the relay output (-1 = unassigned). |
| `buttonPin` | `int` | `-1` | ESP32 GPIO pin for optional physical manual push button (-1 = none). |
| `ledPin` | `int` | `-1` | ESP32 GPIO pin for optional status LED indicator (-1 = none). |
| `enabled` | `bool` | `true` | Whether the channel is active and visible in the UI. |
| `maxRunTime` | `int` | `180` (`240` for the default pump) | Safety cutoff duration in minutes (1..240) to prevent runaway watering. |
| `pumpChannelIndex` | `int` | `-1` | Index (0..8) of the pump channel required for this valve (-1 = none / self is pump). |

### ChannelState (Runtime Struct)
Volatile runtime state tracked in RAM per channel (`src/channels.h`):

| Field | Type | Description |
| :--- | :--- | :--- |
| `active` | `bool` | `true` if relay is currently energized. |
| `startTime` | `int` | Start time formatted as `HHMM` (-1 = idle). |
| `endTime` | `int` | Expected shutoff time formatted as `HHMM` (-1 = manual indefinite). |
| `startMillis` | `uint32_t` | `millis()` timestamp when the channel was activated. |
| `origin` | `WateringOrigin` | What triggered this channel activation (`Web`, `Button`, `Mqtt`, `Timer`, `Timetable`). Used for the history log and the dashboard badge. |
| `lastRead` | `int` | Last raw pin reading of the physical push button (debounce input). |
| `lastDebounce` | `unsigned long` | `millis()` of the last raw pin change (debounce time is 50 ms). |
| `buttonState` | `int` | Debounced state of the physical push button (`HIGH` / `LOW`). |
| `pressStartMillis` | `unsigned long` | Timestamp when button was first pressed (used for long-press detection). |
| `longPressTriggered`| `bool` | Flag preventing repeated triggers during a single continuous press. |

---

## Sensor Types & De-Condensation

### SensorType (Enum)
Supported physical sensor drivers and measurement protocols:

```cpp
enum class SensorType : uint8_t {
    NONE            = 0,
    DHT11           = 1,
    DHT22           = 2,
    SHT3X           = 3,        // SHT30, SHT31, SHT35 (I2C)
    SHT4X           = 4,        // SHT40, SHT41, SHT45 (I2C)
    BME280          = 5,        // Bosch BME280 (I2C)
    SOIL_ANALOG     = 6,        // Resistive analog soil moisture
    SOIL_CAPACITIVE = 7,        // Capacitive analog soil moisture (e.g., v1.2)
    DS18B20         = 8,        // Dallas 1-Wire temperature sensor
    RAIN_ANALOG     = 9,        // Resistive rain sensor (analog 0..100%)
    RAIN_DIGITAL    = 10        // Digital rain tipping bucket / sensor
};
```

### SensorConfig (Struct)
Configuration for each sensor slot:

| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `type` | `SensorType` | `NONE` (0) | Type identifier from the enum above. |
| `name` | `String` | `""` | User-defined label (e.g. "Rasen Süd", "Gewächshaus"). |
| `dataPin` | `int` | `-1` | GPIO pin for 1-Wire, analog ADC, DHT, or rain input (-1 for default I2C pins 21/22). |
| `powerPin` | `int` | `-1` | Optional GPIO pin to power the sensor only during measurements (-1 = always powered). |
| `i2cAddress` | `int` | `-1` | I2C address override (e.g. `0x44` or `0x45` for SHT, `0x76` or `0x77` for BME280; -1 = library default). |
| `enabled` | `bool` | `true` | Whether this sensor slot is queried in the measurement loop. |
| `soilMin` | `int` | `4095` | Raw ADC value corresponding to 0% moisture (dry soil calibration). |
| `soilMax` | `int` | `0` | Raw ADC value corresponding to 100% moisture (wet soil calibration). |
| `offset` | `float` | `0.0` | Generic single-value offset (soil moisture %, rain %). |
| `tempOffset` | `float` | `0.0` | Temperature calibration offset in °C. |
| `humidityOffset` | `float` | `0.0` | Relative humidity calibration offset in %. |
| `pressureOffset` | `float` | `0.0` | Barometric pressure calibration offset in hPa. |
| `heaterAutoEnabled`| `bool` | `false` | Enable automatic de-condensation heating for SHT3x / SHT4x. |
| `heaterMode` | `int` | `0` | Trigger mode: `0` = Schedule, `1` = Humidity Threshold, `2` = Both. |
| `heaterTime` | `int` | `400` | Daily scheduled heat time as `HHMM` (default `04:00`). |
| `heaterThreshold` | `int` | `95` | Relative humidity threshold in % triggering auto-heat (50..100%). |
| `heaterDuration` | `int` | `10` | Heating pulse duration in seconds (range: 2..60s). |
| `heaterCooldown` | `int` | `120` | Lockout / cooldown between automatic heatings in minutes (5..1440 min). |

### SensorReading (Runtime Struct)
Cached readings stored in RAM and returned via `/api/sensor_readings`:

| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `temperature` | `float` | `NAN` | Current temperature in °C. |
| `humidity` | `float` | `NAN` | Current relative humidity in % (0..100). |
| `pressure` | `float` | `NAN` | Current barometric pressure in hPa (BME280 only). |
| `soilMoisture` | `int` | `-1` | Calibrated soil moisture in % (0..100, -1 = unavailable). |
| `rainPercent` | `int` | `-1` | Rain intensity in % (0..100, -1 = unavailable). |
| `valid` | `bool` | `false` | `true` if the reading succeeded and is within physical limits. |
| `timestamp` | `unsigned long` | `0` | System `millis()` when the sensor was read. |

### SHT Heater Modes & Logic

For Sensirion **SHT3x** (`SHT30`, `SHT31`, `SHT35`) and **SHT4x** (`SHT40`, `SHT41`, `SHT45`) sensors, an integrated resistive heater can be energized to drive off condensation:

- **Manual Trigger**: Via the web button or `POST /api/sensors/heater` with JSON body `{"index": X, "duration": Y}` (duration is clamped to 2..60 s). Status: `GET /api/sensors/heater?index=X`.
- **Scheduled Trigger (`heaterMode = 0`)**: Fires once daily at `heaterTime` (e.g. 04:00 before sunrise).
- **Threshold Trigger (`heaterMode = 1`)**: Fires when relative humidity exceeds `heaterThreshold` (e.g. 95%), subject to `heaterCooldown` minutes lockout.
- **Combined (`heaterMode = 2`)**: Triggers on either condition.
- **Cooling Guard**: After heating completes, a 60-second cooldown period prevents temperature/humidity readings from skewing automation decisions.

---

## Flow Sensor & Leak Detection

### LeakAlert (Enum)
Status code for water flow anomalies (`src/flow_sensor.h`):

```cpp
enum LeakAlert : uint8_t {
    LEAK_ALERT_NONE            = 0, // System normal, flow matches valve state
    LEAK_ALERT_UNINTENDED_FLOW = 1, // Water flowing while all valves are closed (pipe burst / leak)
    LEAK_ALERT_DRY_RUN         = 2  // Pump active with zero flow (dry run / pump failure)
};
```

### FlowSensorConfig (Struct)
Hardware and threshold configuration for the pulse flow meter:

| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enabled` | `bool` | `false` | Enable flow sensor pulse counting and metrics. |
| `pin` | `int` | `-1` | GPIO input pin with hardware interrupt connected to flow sensor hall effect output. |
| `pulsesPerLiter` | `float` | `450.0` | Calibration factor (pulses per 1 liter of water). |
| `leakDetection` | `bool` | `false` | Automatically flag unintended flow when no valves are running. |
| `dryRunProtection` | `bool` | `false` | Automatically flag zero flow when a pump is running. |
| `leakFlowWithoutDemandTimeout` | `int` | `30` | Seconds of continuous flow with 0 valves active before triggering `LEAK_ALERT_UNINTENDED_FLOW`. |
| `leakNoFlowTimeout` | `int` | `60` | Seconds of 0 flow with active pump before triggering `LEAK_ALERT_DRY_RUN`. |
| `minFlowThreshold` | `float` | `0.2` | Minimum flow rate in L/min required to consider water moving. |

---

## Watering & Automation Types

### WateringOrigin (Enum)
Identifies what initiated the current watering operation:

```cpp
enum class WateringOrigin : uint8_t {
    None      = 0, // Legacy / Generic manual
    Timer     = 1, // Quick timer sequence
    Timetable = 2, // Automated weekly schedule
    Web       = 3, // Manual toggle via Web UI
    Button    = 4, // Physical hardware button / switch
    Mqtt      = 5  // MQTT / Home Assistant command
};
```

Defined in [`src/config.h`](src/config.h). The value is stored per channel (`ChannelState.origin`), per sequence (`WateringSequence.origin`) and in every history entry (`WateringLogEntry.origin`). The REST API returns it as a string: `"Manual"`, `"Timer"`, `"Timetable"`, `"Web"`, `"Button"`, `"MQTT"`.

### WateringSubPhase (Enum)
Internal state machine phases for multi-valve sequences with pump interlocks:

```cpp
enum class WateringSubPhase : uint8_t {
    Init,      // Initializing step parameters
    PumpLead,  // Valve opened; waiting pumpLeadTime seconds before starting pump
    Watering,  // Valve and pump active for specified duration
    PumpLag,   // Valve closing; pump running pumpLagTime seconds to dissipate pressure
    Delay,     // Inter-channel pause (channelDelay seconds)
    Done       // Sequence complete
};
```

### WateringSequence (Runtime Struct)
Tracks the active multi-channel queue in RAM (`src/watering.h`):

| Field | Type | Description |
| :--- | :--- | :--- |
| `origin` | `WateringOrigin` | What triggered this sequence. |
| `channelOrder[MAX_CHANNELS]` | `int[]` | Array of channel indices in execution order (-1 indicates end). |
| `durations[MAX_CHANNELS]` | `int[]` | Run duration per channel in minutes. |
| `stepCount` | `int` | Number of channels to run in this sequence. |
| `currentStep` | `int` | Index of the channel currently running (0..stepCount-1). |
| `subPhase` | `WateringSubPhase`| Current phase (Init, PumpLead, Watering, PumpLag, Delay). |
| `phaseStartMillis` | `uint32_t` | `millis()` timestamp when the current sub-phase started. |
| `endTime` | `int` | Scheduled end time in `HHMM` for UI display. |
| `startMillis` | `uint32_t` | Sequence start timestamp. |
| `active` | `bool` | `true` if a sequence is currently in progress. |
| `isParallel` | `bool` | `true` if channels are running simultaneously (synchronous mode). |

### ScheduleConfig (Struct)
A weekly scheduled watering program:

| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enabled` | `bool` | `false` | Enable or disable this program. |
| `activeDays[7]` | `bool[]` | `[false...]`| Array of 7 booleans (Index 0 = Monday ... Index 6 = Sunday). |
| `onTime` | `int` | `-1` | Start time in `HHMM` format (e.g. `630` for 06:30, -1 = disabled). |
| `durations[MAX_CHANNELS]` | `int[]` | `[0...]` | Duration in minutes for each channel (0 = skip channel). |

### TimerConfig (Struct)
Dashboard quick-timer settings:

| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `duration` | `int` | `30` | Default runtime in minutes. |
| `time` | `int` | `-1` | Optional delayed start time in `HHMM` (-1 = run immediately). |
| `timeEnabled` | `bool` | `false` | Whether delayed start is enabled. |
| `allChannels` | `bool` | `false` | Run all selected channels sequentially. |
| `selectedChannels[MAX_CHANNELS]` | `int[]` | `[1, 2, 3, -1...]` | Array of channel indices to run (default: the three default valves). |

### AutomationConfig (Struct)
Environmental overrides and safety safeguards:

| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `automaticMode` | `bool` | `false` | Master toggle for schedule automation. |
| `precipitationMode` | `bool` | `false` | Skip watering if past rain exceeds `precipitationAmount`. |
| `precipitationAmount` | `float` | `20.0` | Past rain threshold in mm. |
| `precipitationModeForecast` | `bool` | `false` | Skip watering if forecast rain exceeds `precipitationAmountForecast`. |
| `precipitationAmountForecast` | `float` | `20.0` | Forecast rain threshold in mm. |
| `precipitationProbabilityModeForecast`| `bool` | `false` | Skip watering if forecast rain probability exceeds threshold. |
| `precipitationProbabilityForecast`| `int` | `50` | Forecast rain probability threshold in % (0..100). |
| `mentionSunset` | `bool` | `false` | Shift schedules relative to daily sunset time. |
| `soilMoistureMode` | `bool` | `false` | Skip watering if soil moisture is above threshold. |
| `soilMoistureThreshold` | `int` | `60` | Soil moisture cutoff in % (0..100). |
| `soilSensorIndex` | `int` | `-1` | Sensor index (0..5) used for soil moisture check (-1 = none). |
| `useRainSensor` | `bool` | `false` | Enable the physical / analog rain sensor check. |
| `rainSensorIndex` | `int` | `-1` | Sensor index (0..5) of the rain sensor (-1 = none). |
| `rainSensorThreshold` | `int` | `10` | Rain sensor threshold in % (0..100) that interrupts / blocks watering. |
| `rainSensorPin` | `int` | `-1` | *Deprecated* – use `rainSensorIndex`. Kept for config compatibility. |
| `rainSensorActiveHigh` | `bool` | `true` | *Deprecated* – kept for config compatibility. |
| `frostProtection` | `bool` | `false` | Abort watering if temperature is below frost threshold. |
| `frostTemperature` | `float` | `3.0` | Frost cutoff temperature in °C. |
| `frostValveProtection` | `bool` | `false` | Open valves (without pump) during freezing conditions to relieve line pressure. |
| `waterRestrictionEnabled` | `bool` | `false` | Enforce midday heat / municipal watering restrictions. |
| `waterRestrictionStartTime`| `int` | `1100` | Restriction start time in `HHMM` (11:00). |
| `waterRestrictionEndTime` | `int` | `1700` | Restriction end time in `HHMM` (17:00). |
| `waterRestrictionTempThreshold` | `float` | `27.0` | Ambient temperature threshold in °C triggering restriction. |
| `waterRestrictionAbortActive` | `bool` | `true` | Abort currently running watering when restriction activates. |
| `waterRestrictionTempSource` | `int` | `-1` | Temperature source: `-2` = Weather API, `-1` = Auto (first available), `0..5` = Sensor index. |
| `waterRestrictionWarnManual`| `bool` | `true` | Show confirmation warning before manual watering during active restriction. |
| `channelDelay` | `int` | `0` | Pause duration between channels in seconds. |
| `seasonalAdjust` | `int` | `100` | Global multiplier for watering durations in % (default 100%). |
| `pumpLeadTime` | `int` | `0` | Seconds valve opens before pump starts. |
| `pumpLagTime` | `int` | `0` | Seconds pump continues after valve finishes. |
| `stopValvesOnPumpStop` | `bool` | `true` | Close open valves if the pump shuts off. |
| `startPumpOnValveStart` | `bool` | `true` | Automatically activate pump when a valve opens. |
| `synchronousWatering` | `bool` | `false` | Run all active channels simultaneously instead of sequentially. |

### WateringLogEntry (Struct)
Record of a completed watering run stored in the ring buffer:

| Field | Type | Description |
| :--- | :--- | :--- |
| `date` | `int` | Date as `YYYYMMDD` (e.g. `20261019`). |
| `startTime` | `int` | Start time as `HHMM`. |
| `endTime` | `int` | End time as `HHMM`. |
| `channelIndex` | `int` | Channel index (0..8) that ran. |
| `durationMinutes`| `int` | Total minutes elapsed. |
| `origin` | `uint8_t` | Trigger source (see `WateringOrigin`): `0` = Manual / legacy, `1` = Timer, `2` = Timetable, `3` = Web UI, `4` = Hardware button, `5` = MQTT. |

---

## Networking, Weather & Services

### NetworkConfig (Struct)
| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `ssid` | `String` | `""` | Last connected WiFi SSID (informational). |
| `hostname` | `String` | `"GardenSprinkler"` | mDNS and DHCP network hostname. |
| `apName` | `String` | `"GardenSprinkler-Setup"`| SSID of the fallback WiFi Access Point. |
| `apPassword` | `String` | `"Garden123!"` | AP password (empty = open network, minimum 8 characters if set). |

### WeatherConfig (Struct)
| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enabled` | `bool` | `false` | Enable weather integration. |
| `showForecast` | `bool` | `false` | Display weather widget on dashboard. |
| `weatherChannel` | `String` | `"open-meteo"` | Weather provider. Only `"open-meteo"` is implemented (OpenWeather / WeatherAPI were removed). |
| `weatherModel` | `String` | `"best_match"`| Weather model for Open-Meteo (e.g. `"icon_d2"`, `"ecmwf_ifs025"`). |
| `apiKey` | `String` | `""` | Legacy field, unused (Open-Meteo is keyless). |
| `latitude` | `float` | `52.51859` | Geographic latitude of installation site. |
| `longitude` | `float` | `13.37334` | Geographic longitude of installation site. |
| `durationPast` | `int` | `24` | Hours to look back for accumulated precipitation. |
| `durationForecast` | `int` | `24` | Hours to look ahead for forecasted precipitation. |

### MQTTConfig (Struct)
| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enabled` | `bool` | `false` | Enable MQTT client. |
| `server` | `String` | `""` | IP address or hostname of the MQTT broker. |
| `port` | `int` | `1883` | TCP port of the broker. |
| `user` | `String` | `""` | MQTT username (optional). |
| `password` | `String` | `""` | MQTT password (optional). |
| `topicPrefix` | `String` | `"garden/sprinkler"` | Base topic namespace. |
| `homeAssistantDiscovery` | `bool` | `true` | Publish Home Assistant MQTT Discovery payloads. |

### SystemSettingsConfig (Struct)
| Field | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `appName` | `String` | `""` | Custom application name displayed in the header (empty = translated default title). |
| `ntpServer` | `String` | `"pool.ntp.org"` | NTP server for clock synchronization. |
| `timezone` | `String` | `"CET-1CEST,M3.5.0/2,M10.5.0/3"` | POSIX timezone string with automatic DST switching. |
| `autoRebootEnabled` | `bool` | `false` | Enable scheduled daily system restart. |
| `autoRebootTime` | `int` | `300` | Restart time as `HHMM` (default 03:00). |
| `maxLogEntries` | `int` | `45` | Number of log entries to retain in RAM. |
| `buttonLock` | `bool` | `false` | Lock physical buttons (ignore hardware inputs). |
| `statusLedEnabled` | `bool` | `true` | Drive the global heartbeat / status LED. |
| `statusLedPin` | `int` | `2` | GPIO pin for the status LED (GPIO 2 = onboard LED). |
| `offlineMode` | `bool` | `false` | Maintain persistent standalone Access Point mode without searching for WiFi. |

---

## Root Configuration (Config)

The root structure in [`src/config.h`](src/config.h) ties all modules together:

```cpp
struct Config {
    const char* VERSION = "2.4.0";
    String language; // "de", "en", "fr", "es", "it", "nl", "da", "pl", "pt", "sv", "no", "cs"

    NetworkConfig        network;
    WeatherConfig        weather;
    AutomationConfig     automation;
    TimerConfig          timer;
    MQTTConfig           mqtt;
    SystemSettingsConfig sys;
    FlowSensorConfig     flow;

    int channelCount;                       // Active channel count (1..MAX_CHANNELS)
    ChannelConfig channels[MAX_CHANNELS];

    int sensorCount;                        // Active sensor count (0..MAX_SENSORS)
    SensorConfig sensors[MAX_SENSORS];

    ScheduleConfig schedules[MAX_SCHEDULES];

    WateringLogEntry log[MAX_LOG_ENTRIES];  // RAM ring buffer
    int logCount = 0;
    int logHead  = 0;
};
```

---

## JSON Schema & REST API Mapping

When exported via `/api/settings` or stored in `data/config.json`, the C++ types map to JSON properties as follows:

| C++ Struct Field | JSON Key | Example / Type | Notes |
| :--- | :--- | :--- | :--- |
| `Config.language` | `"language"` | `"de"` | One of the 12 supported UI languages (`de`, `en`, `fr`, `es`, `it`, `nl`, `da`, `pl`, `pt`, `sv`, `no`, `cs`) |
| `ChannelConfig.type` | `"channels[i].type"` | `0` | Integer enum (0=Valve, 1=Pump, 2=Action) |
| `ChannelConfig.pumpChannelIndex`| `"channels[i].pumpChannelIndex"`| `-1` | -1 or 0-based channel index |
| `SensorConfig.type` | `"sensors[i].type"` | `3` | Integer enum (3=SHT3x, 4=SHT4x, etc.) |
| `SensorConfig.heaterAutoEnabled`| `"sensors[i].heaterAutoEnabled"`| `false` | Boolean |
| `SensorConfig.heaterMode` | `"sensors[i].heaterMode"` | `0` | 0=Schedule, 1=Threshold, 2=Both |
| `SensorConfig.heaterTime` | `"sensors[i].heaterTime"` | `400` | Integer `HHMM` (400 = 04:00) |
| `FlowSensorConfig.pulsesPerLiter`| `"flow.pulsesPerLiter"` | `450.0` | Float |
| `AutomationConfig.seasonalAdjust`| `"automation.seasonalAdjust"`| `100` | Multiplier percentage (10..300) |
| `ScheduleConfig.activeDays` | `"schedules[i].activeDays"`| `[true, false, ...]` | 7 boolean values |
| `ScheduleConfig.onTime` | `"schedules[i].onTime"` | `630` | Integer `HHMM` (630 = 06:30) |
