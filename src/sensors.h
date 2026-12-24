#ifndef SENSORS_H
#define SENSORS_H

#include <Arduino.h>

#include "config.h"

// Cached reading from any sensor
struct SensorReading {
    float temperature       = NAN;
    float humidity          = NAN;
    float pressure          = NAN;  // hPa, only BME280
    int soilMoisture        = -1;   // 0-100 %, -1 = not available
    int rainPercent         = -1;   // 0-100 %, -1 = not available
    bool valid              = false;
    unsigned long timestamp = 0;
};

// Public API
void initSensors();
void readAllSensors();  // Call from loop (self-throttled)
SensorReading getSensorReading(int index);
bool isSensorAvailable(int index);
String getSensorTypeName(SensorType type);
int readSensorRaw(int index, int overrideDataPin = -1, int overridePowerPin = -1);

// SHT Heater API
bool triggerSensorHeater(int index, int durationSeconds = 10);
bool isSensorHeating(int index = -1);
int getSensorHeaterRemainingSeconds(int index);
bool isSensorCooling(int index);
void handleSensorHeaterLoop();

// Aggregate convenience - returns first valid reading of each type
float getTemperature();  // NAN if none available
float getHumidity();     // NAN if none available
float getPressure();     // NAN if none available
int getSoilMoisture();   // -1 if none available
int getRainPercent();    // -1 if none available

String getTemperatureSensorName();
String getHumiditySensorName();
String getSoilMoistureSensorName();

#endif  // SENSORS_H
