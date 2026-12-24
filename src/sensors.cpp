#include "sensors.h"

#include <Adafruit_BME280.h>
#include <Adafruit_SHT31.h>
#include <Adafruit_SHT4x.h>
#include <DHT.h>
#include <DallasTemperature.h>
#include <OneWire.h>
#include <Wire.h>

#include "WebSerialUtils.h"
#include "configuration.h"
#include "ntp.h"

// MARK: Internal state
static const unsigned long SENSOR_READ_INTERVAL_MS = 60000;  // 60 seconds
static unsigned long lastSensorReadMs              = 0;
static bool sensorsInitialized                     = false;

static SensorReading readings[MAX_SENSORS];
static bool sensorAvailable[MAX_SENSORS] = {false};

// Internal state for exponential moving average (EMA) smoothing
struct SmoothedSensorState {
    bool initialized   = false;
    float temperature  = NAN;
    float humidity     = NAN;
    float pressure     = NAN;
    float soilMoisture = -1.0f;
    float rainPercent  = -1.0f;
};
static SmoothedSensorState smoothedState[MAX_SENSORS];

// SHT Heater State Tracking
struct SensorHeaterState {
    bool active                     = false;
    unsigned long startMs           = 0;
    unsigned long endMs             = 0;
    unsigned long cooldownUntilMs   = 0;
    unsigned long lastPulseMs       = 0;
    unsigned long lastAutoTriggerMs = 0;
    int lastAutoTriggerDay          = -1;
    int lastAutoTriggerMinute       = -1;
};
static SensorHeaterState heaterState[MAX_SENSORS];

// Fast oversampled analog read to eliminate ADC noise/jitter (takes ~20ms)
static int analogReadOversampled(int pin, int samples = 10, int sampleDelayMs = 2) {
    if (pin < 0 || pin > 39) return -1;
    long sum = 0;
    for (int s = 0; s < samples; s++) {
        sum += analogRead(pin);
        if (sampleDelayMs > 0 && s < samples - 1) {
            delay(sampleDelayMs);
        }
    }
    return (int)(sum / samples);
}

// Sensor driver instances (created on init)
static Adafruit_SHT31* sht31_instance     = nullptr;
static Adafruit_SHT4x* sht40_instance     = nullptr;
static Adafruit_BME280* bme280_instance   = nullptr;
static DHT* dht_instances[MAX_SENSORS]    = {nullptr};
static OneWire* oneWire_instance          = nullptr;
static DallasTemperature* dallas_instance = nullptr;

// MARK: Init
void initSensors() {
    for (int i = 0; i < MAX_SENSORS; i++) {
        readings[i]        = SensorReading();
        sensorAvailable[i] = false;
        smoothedState[i]   = SmoothedSensorState();
        heaterState[i]     = SensorHeaterState();
    }

    for (int i = 0; i < config.sensorCount; i++) {
        const auto& sc = config.sensors[i];
        if (!sc.enabled || sc.type == SensorType::NONE) continue;

        switch (sc.type) {
            case SensorType::SHT3X: {
                if (!sht31_instance) sht31_instance = new Adafruit_SHT31();
                uint8_t addr = (sc.i2cAddress > 0) ? sc.i2cAddress : 0x44;
                if (sht31_instance->begin(addr)) {
                    sensorAvailable[i] = true;
                    printFormatted("SHT3x (SHT30/31/35) sensor found at 0x%02X\n", addr);
                } else {
                    printFormatted("SHT3x (SHT30/31/35) sensor NOT found at 0x%02X - skipping\n",
                                   addr);
                }
                break;
            }
            case SensorType::SHT4X: {
                if (!sht40_instance) sht40_instance = new Adafruit_SHT4x();
                if (sht40_instance->begin()) {
                    sensorAvailable[i] = true;
                    println("SHT4x (SHT40/41/45) sensor found");
                } else {
                    println("SHT4x (SHT40/41/45) sensor NOT found - skipping");
                }
                break;
            }
            case SensorType::DHT11:
            case SensorType::DHT22: {
                if (sc.dataPin < 0) {
                    printFormatted("DHT sensor %d: no data pin configured\n", i);
                    break;
                }
                uint8_t dhtType  = (sc.type == SensorType::DHT11) ? DHT11 : DHT22;
                dht_instances[i] = new DHT(sc.dataPin, dhtType);
                dht_instances[i]->begin();
                sensorAvailable[i] = true;
                printFormatted("DHT%d initialized on GPIO %d\n",
                               (sc.type == SensorType::DHT11) ? 11 : 22, sc.dataPin);
                break;
            }
            case SensorType::BME280: {
                if (!bme280_instance) bme280_instance = new Adafruit_BME280();
                uint8_t addr = (sc.i2cAddress > 0) ? sc.i2cAddress : 0x76;
                if (bme280_instance->begin(addr)) {
                    sensorAvailable[i] = true;
                    printFormatted("BME280 sensor found at 0x%02X\n", addr);
                } else {
                    printFormatted("BME280 sensor NOT found at 0x%02X - skipping\n", addr);
                }
                break;
            }
            case SensorType::SOIL_ANALOG:
            case SensorType::SOIL_CAPACITIVE:
            case SensorType::RAIN_ANALOG:
            case SensorType::RAIN_DIGITAL: {
                if (sc.dataPin < 0) {
                    printFormatted("Analog/Rain/Digital sensor %d: no data pin configured\n", i);
                    break;
                }
                pinMode(sc.dataPin, INPUT);
                if (sc.powerPin >= 0) {
                    pinMode(sc.powerPin, OUTPUT);
                    digitalWrite(sc.powerPin, LOW);
                }
                sensorAvailable[i] = true;
                printFormatted("Analog/Rain/Digital sensor %d initialized on GPIO %d\n", i,
                               sc.dataPin);
                break;
            }
            case SensorType::DS18B20: {
                if (sc.dataPin < 0) {
                    printFormatted("DS18B20 sensor %d: no data pin configured\n", i);
                    break;
                }
                if (!oneWire_instance) {
                    oneWire_instance = new OneWire(sc.dataPin);
                    dallas_instance  = new DallasTemperature(oneWire_instance);
                    dallas_instance->begin();
                }
                if (dallas_instance->getDeviceCount() > 0) {
                    sensorAvailable[i] = true;
                    printFormatted("DS18B20 found on GPIO %d (%d devices)\n", sc.dataPin,
                                   dallas_instance->getDeviceCount());
                } else {
                    printFormatted("DS18B20 NOT found on GPIO %d - skipping\n", sc.dataPin);
                }
                break;
            }
            default:
                break;
        }
    }

    sensorsInitialized = true;
    // Force an initial read
    lastSensorReadMs = millis() - SENSOR_READ_INTERVAL_MS;
    readAllSensors();
}

// MARK: Read all sensors
void readAllSensors() {
    if (!sensorsInitialized) return;
    if (millis() - lastSensorReadMs < SENSOR_READ_INTERVAL_MS) return;
    lastSensorReadMs = millis();

    for (int i = 0; i < config.sensorCount; i++) {
        if (!sensorAvailable[i]) continue;
        const auto& sc = config.sensors[i];

        SensorReading& r = readings[i];
        r.timestamp      = millis();
        r.valid          = false;

        switch (sc.type) {
            case SensorType::SHT3X: {
                if (!sht31_instance) break;
                if (heaterState[i].active || millis() < heaterState[i].cooldownUntilMs) {
                    // Sensor is actively heating or cooling down: keep previous reading valid
                    break;
                }
                float t = sht31_instance->readTemperature();
                float h = sht31_instance->readHumidity();
                if (!isnan(t) && !isnan(h)) {
                    float tOff = (sc.tempOffset != 0.0f) ? sc.tempOffset : sc.offset;
                    float rawT = t + tOff;
                    float rawH = constrain(h + sc.humidityOffset, 0.0f, 100.0f);
                    if (!smoothedState[i].initialized || isnan(smoothedState[i].temperature)) {
                        smoothedState[i].temperature = rawT;
                        smoothedState[i].humidity    = rawH;
                    } else {
                        // Exponential Moving Average (30% new, 70% history)
                        smoothedState[i].temperature =
                            0.30f * rawT + 0.70f * smoothedState[i].temperature;
                        smoothedState[i].humidity =
                            0.30f * rawH + 0.70f * smoothedState[i].humidity;
                    }
                    r.temperature = smoothedState[i].temperature;
                    r.humidity    = constrain(smoothedState[i].humidity, 0.0f, 100.0f);
                    r.valid       = true;
                    smoothedState[i].initialized = true;
                }
                break;
            }
            case SensorType::SHT4X: {
                if (!sht40_instance) break;
                if (heaterState[i].active || millis() < heaterState[i].cooldownUntilMs) {
                    // Sensor is actively heating or cooling down: keep previous reading valid
                    break;
                }
                sensors_event_t humEvt, tempEvt;
                if (sht40_instance->getEvent(&humEvt, &tempEvt)) {
                    float tOff = (sc.tempOffset != 0.0f) ? sc.tempOffset : sc.offset;
                    float rawT = tempEvt.temperature + tOff;
                    float rawH =
                        constrain(humEvt.relative_humidity + sc.humidityOffset, 0.0f, 100.0f);
                    if (!smoothedState[i].initialized || isnan(smoothedState[i].temperature)) {
                        smoothedState[i].temperature = rawT;
                        smoothedState[i].humidity    = rawH;
                    } else {
                        smoothedState[i].temperature =
                            0.30f * rawT + 0.70f * smoothedState[i].temperature;
                        smoothedState[i].humidity =
                            0.30f * rawH + 0.70f * smoothedState[i].humidity;
                    }
                    r.temperature = smoothedState[i].temperature;
                    r.humidity    = constrain(smoothedState[i].humidity, 0.0f, 100.0f);
                    r.valid       = true;
                    smoothedState[i].initialized = true;
                }
                break;
            }
            case SensorType::DHT11:
            case SensorType::DHT22: {
                DHT* dht = dht_instances[i];
                if (!dht) break;
                float t = dht->readTemperature();
                float h = dht->readHumidity();
                if (!isnan(t) && !isnan(h)) {
                    float tOff = (sc.tempOffset != 0.0f) ? sc.tempOffset : sc.offset;
                    float rawT = t + tOff;
                    float rawH = constrain(h + sc.humidityOffset, 0.0f, 100.0f);
                    if (!smoothedState[i].initialized || isnan(smoothedState[i].temperature)) {
                        smoothedState[i].temperature = rawT;
                        smoothedState[i].humidity    = rawH;
                    } else {
                        smoothedState[i].temperature =
                            0.30f * rawT + 0.70f * smoothedState[i].temperature;
                        smoothedState[i].humidity =
                            0.30f * rawH + 0.70f * smoothedState[i].humidity;
                    }
                    r.temperature = smoothedState[i].temperature;
                    r.humidity    = constrain(smoothedState[i].humidity, 0.0f, 100.0f);
                    r.valid       = true;
                    smoothedState[i].initialized = true;
                }
                break;
            }
            case SensorType::BME280: {
                if (!bme280_instance) break;
                float t = bme280_instance->readTemperature();
                float h = bme280_instance->readHumidity();
                float p = bme280_instance->readPressure() / 100.0f;  // Pa --> hPa
                if (!isnan(t)) {
                    float tOff = (sc.tempOffset != 0.0f) ? sc.tempOffset : sc.offset;
                    float rawT = t + tOff;
                    float rawH = isnan(h) ? NAN : constrain(h + sc.humidityOffset, 0.0f, 100.0f);
                    float rawP = isnan(p) ? NAN : (p + sc.pressureOffset);
                    if (!smoothedState[i].initialized || isnan(smoothedState[i].temperature)) {
                        smoothedState[i].temperature = rawT;
                        smoothedState[i].humidity    = rawH;
                        smoothedState[i].pressure    = rawP;
                    } else {
                        smoothedState[i].temperature =
                            0.30f * rawT + 0.70f * smoothedState[i].temperature;
                        if (!isnan(rawH)) {
                            smoothedState[i].humidity =
                                isnan(smoothedState[i].humidity)
                                    ? rawH
                                    : (0.30f * rawH + 0.70f * smoothedState[i].humidity);
                        }
                        if (!isnan(rawP)) {
                            smoothedState[i].pressure =
                                isnan(smoothedState[i].pressure)
                                    ? rawP
                                    : (0.40f * rawP + 0.60f * smoothedState[i].pressure);
                        }
                    }
                    r.temperature = smoothedState[i].temperature;
                    r.humidity    = isnan(smoothedState[i].humidity)
                                        ? NAN
                                        : constrain(smoothedState[i].humidity, 0.0f, 100.0f);
                    r.pressure    = smoothedState[i].pressure;
                    r.valid       = true;
                    smoothedState[i].initialized = true;
                }
                break;
            }
            case SensorType::SOIL_ANALOG:
            case SensorType::SOIL_CAPACITIVE: {
                if (sc.powerPin >= 0) {
                    digitalWrite(sc.powerPin, HIGH);
                    delay(260);  // Allow sensor to stabilize
                }
                // 12-sample hardware averaging to filter electrical ADC noise
                int raw = analogReadOversampled(sc.dataPin, 12, 2);
                if (sc.powerPin >= 0) {
                    digitalWrite(sc.powerPin, LOW);
                }
                if (raw >= 0 && raw <= 4095) {
                    int sMin = sc.soilMin;
                    int sMax = sc.soilMax;
                    if (sMin == 0 && sMax == 0) {
                        sMin = 4095;
                        sMax = 0;
                    }
                    if (sMin == sMax) sMin = sMax + 1;
                    int moisture = map(raw, sMax, sMin, 100, 0);
                    moisture     = constrain(moisture, 0, 100);
                    float freshMoisture =
                        (float)constrain((int)round((float)moisture + sc.offset), 0, 100);
                    if (!smoothedState[i].initialized || smoothedState[i].soilMoisture < 0.0f) {
                        smoothedState[i].soilMoisture = freshMoisture;
                    } else {
                        // EMA: 35% new sample, 65% history (smooths fluctuations while tracking
                        // real trends)
                        smoothedState[i].soilMoisture =
                            0.35f * freshMoisture + 0.65f * smoothedState[i].soilMoisture;
                    }
                    r.soilMoisture = constrain((int)round(smoothedState[i].soilMoisture), 0, 100);
                    r.valid        = true;
                    smoothedState[i].initialized = true;
                }
                break;
            }
            case SensorType::RAIN_ANALOG: {
                if (sc.powerPin >= 0) {
                    digitalWrite(sc.powerPin, HIGH);
                    delay(260);  // Allow sensor to stabilize
                }
                int raw = analogReadOversampled(sc.dataPin, 12, 2);
                if (sc.powerPin >= 0) {
                    digitalWrite(sc.powerPin, LOW);
                }
                if (raw >= 0 && raw <= 4095) {
                    int rMin = sc.soilMin;
                    int rMax = sc.soilMax;
                    if (rMin == 0 && rMax == 0) {
                        rMin = 4095;
                        rMax = 0;
                    }
                    if (rMin == rMax) rMin = rMax + 1;
                    int rain        = map(raw, rMax, rMin, 100, 0);
                    rain            = constrain(rain, 0, 100);
                    float freshRain = (float)constrain((int)round((float)rain + sc.offset), 0, 100);
                    if (!smoothedState[i].initialized || smoothedState[i].rainPercent < 0.0f) {
                        smoothedState[i].rainPercent = freshRain;
                    } else {
                        // Asymmetric EMA filter: Fast reaction when rain starts (alpha=0.85),
                        // smooth decay when drying (alpha=0.25)
                        float alpha = (freshRain > smoothedState[i].rainPercent) ? 0.85f : 0.25f;
                        smoothedState[i].rainPercent =
                            alpha * freshRain + (1.0f - alpha) * smoothedState[i].rainPercent;
                    }
                    r.rainPercent = constrain((int)round(smoothedState[i].rainPercent), 0, 100);
                    r.valid       = true;
                    smoothedState[i].initialized = true;
                }
                break;
            }
            case SensorType::RAIN_DIGITAL: {
                if (sc.powerPin >= 0) {
                    digitalWrite(sc.powerPin, HIGH);
                    delay(260);  // Allow sensor to stabilize
                }
                int raw = digitalRead(sc.dataPin);
                if (sc.powerPin >= 0) {
                    digitalWrite(sc.powerPin, LOW);
                }
                // Active-Low = 0 (default), Active-High = 1
                bool isRaining = false;
                if (sc.soilMin == 1) {
                    isRaining = (raw == HIGH);
                } else {
                    isRaining = (raw == LOW);
                }
                r.rainPercent                = isRaining ? 100 : 0;
                smoothedState[i].rainPercent = (float)r.rainPercent;
                r.valid                      = true;
                smoothedState[i].initialized = true;
                break;
            }
            case SensorType::DS18B20: {
                if (!dallas_instance) break;
                dallas_instance->requestTemperatures();
                float t = dallas_instance->getTempCByIndex(0);
                if (t != DEVICE_DISCONNECTED_C) {
                    float tOff = (sc.tempOffset != 0.0f) ? sc.tempOffset : sc.offset;
                    float rawT = t + tOff;
                    if (!smoothedState[i].initialized || isnan(smoothedState[i].temperature)) {
                        smoothedState[i].temperature = rawT;
                    } else {
                        smoothedState[i].temperature =
                            0.30f * rawT + 0.70f * smoothedState[i].temperature;
                    }
                    r.temperature                = smoothedState[i].temperature;
                    r.valid                      = true;
                    smoothedState[i].initialized = true;
                }
                break;
            }
            default:
                break;
        }
    }
}

// MARK: Accessors
SensorReading getSensorReading(int index) {
    if (index < 0 || index >= config.sensorCount) return SensorReading();
    return readings[index];
}

bool isSensorAvailable(int index) {
    if (index < 0 || index >= config.sensorCount) return false;
    return sensorAvailable[index];
}

String getSensorTypeName(SensorType type) { return String(sensorTypeName(type)); }

// Aggregate convenience
float getTemperature() {
    for (int i = 0; i < config.sensorCount; i++) {
        if (readings[i].valid && !isnan(readings[i].temperature)) {
            return readings[i].temperature;
        }
    }
    return NAN;
}

float getHumidity() {
    for (int i = 0; i < config.sensorCount; i++) {
        if (readings[i].valid && !isnan(readings[i].humidity)) {
            return readings[i].humidity;
        }
    }
    return NAN;
}

float getPressure() {
    for (int i = 0; i < config.sensorCount; i++) {
        if (readings[i].valid && !isnan(readings[i].pressure)) {
            return readings[i].pressure;
        }
    }
    return NAN;
}

int getSoilMoisture() {
    for (int i = 0; i < config.sensorCount; i++) {
        if (readings[i].valid && readings[i].soilMoisture >= 0) {
            return readings[i].soilMoisture;
        }
    }
    return -1;
}

int getRainPercent() {
    for (int i = 0; i < config.sensorCount; i++) {
        if (readings[i].valid && readings[i].rainPercent >= 0) {
            return readings[i].rainPercent;
        }
    }
    return -1;
}

String getTemperatureSensorName() {
    for (int i = 0; i < config.sensorCount; i++) {
        if (readings[i].valid && !isnan(readings[i].temperature)) {
            return config.sensors[i].name;
        }
    }
    return "";
}

String getHumiditySensorName() {
    for (int i = 0; i < config.sensorCount; i++) {
        if (readings[i].valid && !isnan(readings[i].humidity)) {
            return config.sensors[i].name;
        }
    }
    return "";
}

String getSoilMoistureSensorName() {
    for (int i = 0; i < config.sensorCount; i++) {
        if (readings[i].valid && readings[i].soilMoisture >= 0) {
            return config.sensors[i].name;
        }
    }
    return "";
}

int readSensorRaw(int index, int overrideDataPin, int overridePowerPin) {
    int dataPin = overrideDataPin;
    if (dataPin < 0 && index >= 0 && index < config.sensorCount) {
        dataPin = config.sensors[index].dataPin;
    }

    if (dataPin < 0 || dataPin > 39) {
        return -1;
    }

    int powerPin = overridePowerPin;

    // Only switch power if a valid GPIO > 0 is configured
    if (powerPin > 0 && powerPin <= 39) {
        pinMode(powerPin, OUTPUT);
        digitalWrite(powerPin, HIGH);
        delay(120);  // Allow sensor to power up and stabilize
    }

    // 10 samples over ~18ms eliminates ADC jitter/noise during calibration without introducing time
    // lag
    int raw = analogReadOversampled(dataPin, 10, 2);

    if (powerPin > 0 && powerPin <= 39) {
        digitalWrite(powerPin, LOW);
    }

    return raw;
}

// MARK: SHT Heater API & Automation
bool triggerSensorHeater(int index, int durationSeconds) {
    if (index < 0 || index >= config.sensorCount) return false;
    if (!sensorAvailable[index] || !config.sensors[index].enabled) return false;

    SensorType st = config.sensors[index].type;
    if (st != SensorType::SHT3X && st != SensorType::SHT4X) return false;

    durationSeconds = constrain(durationSeconds, 2, 60);

    if (st == SensorType::SHT3X) {
        if (!sht31_instance) return false;
        sht31_instance->heater(true);
    } else if (st == SensorType::SHT4X) {
        if (!sht40_instance) return false;
        sht40_instance->setHeater(SHT4X_HIGH_HEATER_1S);
        sensors_event_t hEvt, tEvt;
        sht40_instance->getEvent(&hEvt, &tEvt);
        sht40_instance->setHeater(SHT4X_NO_HEATER);
        heaterState[index].lastPulseMs = millis();
    }

    heaterState[index].active          = true;
    heaterState[index].startMs         = millis();
    heaterState[index].endMs           = millis() + ((unsigned long)durationSeconds * 1000UL);
    heaterState[index].cooldownUntilMs = heaterState[index].endMs + 60000UL;  // 60s cooldown

    printFormatted("[Sensors] SHT heater triggered on sensor %d (%s) for %d seconds\n", index,
                   config.sensors[index].name.c_str(), durationSeconds);
    return true;
}

bool isSensorHeating(int index) {
    if (index >= 0 && index < config.sensorCount) {
        return heaterState[index].active;
    }
    for (int i = 0; i < config.sensorCount; i++) {
        if (heaterState[i].active) return true;
    }
    return false;
}

int getSensorHeaterRemainingSeconds(int index) {
    if (index < 0 || index >= config.sensorCount) return 0;
    if (!heaterState[index].active) return 0;
    unsigned long now = millis();
    if (now >= heaterState[index].endMs) return 0;
    return (int)((heaterState[index].endMs - now + 999UL) / 1000UL);
}

bool isSensorCooling(int index) {
    if (index < 0 || index >= config.sensorCount) return false;
    if (heaterState[index].active) return false;
    return (millis() < heaterState[index].cooldownUntilMs);
}

void handleSensorHeaterLoop() {
    unsigned long now = millis();

    // Process active heating cycles and countdowns
    for (int i = 0; i < config.sensorCount; i++) {
        if (heaterState[i].active) {
            if (now >= heaterState[i].endMs) {
                // Heating duration reached -> turn off heater
                heaterState[i].active = false;
                if (config.sensors[i].type == SensorType::SHT3X && sht31_instance) {
                    sht31_instance->heater(false);
                } else if (config.sensors[i].type == SensorType::SHT4X && sht40_instance) {
                    sht40_instance->setHeater(SHT4X_NO_HEATER);
                }
                printFormatted(
                    "[Sensors] SHT heater completed for sensor %d (%s), cooling down for 60s\n", i,
                    config.sensors[i].name.c_str());
            } else if (config.sensors[i].type == SensorType::SHT4X && sht40_instance) {
                // SHT40 pulses: run high heater pulse every 1200ms
                if (now - heaterState[i].lastPulseMs >= 1200) {
                    sht40_instance->setHeater(SHT4X_HIGH_HEATER_1S);
                    sensors_event_t hEvt, tEvt;
                    sht40_instance->getEvent(&hEvt, &tEvt);
                    sht40_instance->setHeater(SHT4X_NO_HEATER);
                    heaterState[i].lastPulseMs = millis();
                }
            }
        }
    }

    // Automated de-condensation check (throttled every 5 seconds)
    static unsigned long lastAutoCheckMs = 0;
    if (now - lastAutoCheckMs < 5000) return;
    lastAutoCheckMs = now;

    int currentHHMM = getCurrentTimeInt();
    int currentMin  = getMinute();
    int currentDay  = getDayOfWeek();

    for (int i = 0; i < config.sensorCount; i++) {
        const auto& sc = config.sensors[i];
        if (!sc.enabled || !sc.heaterAutoEnabled) continue;
        if (sc.type != SensorType::SHT3X && sc.type != SensorType::SHT4X) continue;
        if (!sensorAvailable[i]) continue;
        if (heaterState[i].active || now < heaterState[i].cooldownUntilMs) continue;

        bool trigger         = false;
        String triggerReason = "";

        // Mode 0 = Schedule, Mode 2 = Both
        if (sc.heaterMode == 0 || sc.heaterMode == 2) {
            if (currentHHMM >= 0 && currentHHMM == sc.heaterTime) {
                if (heaterState[i].lastAutoTriggerMinute != currentMin ||
                    heaterState[i].lastAutoTriggerDay != currentDay) {
                    trigger       = true;
                    triggerReason = "Schedule (" + convertTimeToString(sc.heaterTime) + ")";
                }
            }
        }

        // Mode 1 = Threshold, Mode 2 = Both
        if (!trigger && (sc.heaterMode == 1 || sc.heaterMode == 2)) {
            float currentH = readings[i].valid ? readings[i].humidity : NAN;
            if (!isnan(currentH) && currentH >= (float)sc.heaterThreshold) {
                unsigned long cooldownMs = (unsigned long)sc.heaterCooldown * 60000UL;
                if (cooldownMs < 60000UL) cooldownMs = 60000UL;
                if (heaterState[i].lastAutoTriggerMs == 0 ||
                    (now - heaterState[i].lastAutoTriggerMs >= cooldownMs)) {
                    trigger       = true;
                    triggerReason = "Humidity threshold (" + String(currentH, 1) +
                                    "% >= " + String(sc.heaterThreshold) + "%)";
                }
            }
        }

        if (trigger) {
            heaterState[i].lastAutoTriggerMs     = now;
            heaterState[i].lastAutoTriggerMinute = currentMin;
            heaterState[i].lastAutoTriggerDay    = currentDay;
            int dur                              = (sc.heaterDuration > 0) ? sc.heaterDuration : 10;
            printFormatted(
                "[Sensors] Auto SHT heater triggered for sensor %d by %s (duration %ds)\n", i,
                triggerReason.c_str(), dur);
            triggerSensorHeater(i, dur);
        }
    }
}