#ifndef FLOW_SENSOR_H
#define FLOW_SENSOR_H

#include <Arduino.h>
#include "config.h"

// Alert states
enum LeakAlert : uint8_t {
    LEAK_ALERT_NONE = 0,
    LEAK_ALERT_UNINTENDED_FLOW = 1,
    LEAK_ALERT_DRY_RUN = 2
};

// Lifecycle
void initFlowSensor();
void reinitFlowSensor();

// Loop processing (rate calculation, volume accumulation, watchdog)
void handleFlowSensorLoop();

// Telemetry & metrics
float getFlowRate();        // Current flow rate in L/min
float getTodayLiters();     // Water consumed today in Liters
float getTotalLiters();     // Cumulative lifetime water consumed in Liters
float getSessionLiters();   // Water consumed in current/last active watering session in Liters
int   getLeakAlert();       // LeakAlert status

// Controls
void clearLeakAlert();
void resetFlowCounters(bool resetTotal = false);

#endif // FLOW_SENSOR_H
