#include "flow_sensor.h"
#include "WebSerialUtils.h"
#include "channels.h"
#include "ntp.h"
#include "watering.h"

namespace {
    volatile unsigned long isrPulseCount = 0;
    int currentAttachedPin = -1;
    bool isrAttached = false;

    float currentFlowRate = 0.0f;
    float todayLiters     = 0.0f;
    float totalLiters     = 0.0f;
    float sessionLiters   = 0.0f;

    LeakAlert currentLeakAlert = LEAK_ALERT_NONE;

    unsigned long lastCalcMs = 0;
    unsigned long unintendedFlowDurationMs = 0;
    unsigned long noFlowDurationMs = 0;

    bool wasWateringActive = false;
    int lastObservedDay = -1;

    void IRAM_ATTR flowSensorISR() {
        isrPulseCount++;
    }
}

void initFlowSensor() {
    if (!config.flow.enabled || config.flow.pin < 0) {
        return;
    }

    if (!isValidInputPin(config.flow.pin)) {
        printFormatted("Flow sensor pin GPIO %d is invalid!\n", config.flow.pin);
        return;
    }

    pinMode(config.flow.pin, INPUT_PULLUP);
    attachInterrupt(digitalPinToInterrupt(config.flow.pin), flowSensorISR, RISING);
    currentAttachedPin = config.flow.pin;
    isrAttached = true;
    lastCalcMs = millis();

    printFormatted("Flow sensor initialized on GPIO %d (Calib: %.1f pulses/L, Leak Protection: %s)\n",
                   config.flow.pin, config.flow.pulsesPerLiter,
                   config.flow.leakDetection ? "ENABLED" : "DISABLED");
}

void reinitFlowSensor() {
    if (isrAttached && currentAttachedPin >= 0) {
        detachInterrupt(digitalPinToInterrupt(currentAttachedPin));
        isrAttached = false;
        currentAttachedPin = -1;
    }
    noInterrupts();
    isrPulseCount = 0;
    interrupts();
    currentFlowRate = 0.0f;
    unintendedFlowDurationMs = 0;
    noFlowDurationMs = 0;
    initFlowSensor();
}

void handleFlowSensorLoop() {
    if (!config.flow.enabled || currentAttachedPin < 0) {
        return;
    }

    unsigned long now = millis();
    if (now - lastCalcMs < 1000UL) {
        return;
    }

    unsigned long dt = now - lastCalcMs;
    lastCalcMs = now;

    // Read and reset atomic pulse counter
    noInterrupts();
    unsigned long pulses = isrPulseCount;
    isrPulseCount = 0;
    interrupts();

    float pPerL = config.flow.pulsesPerLiter > 0.0f ? config.flow.pulsesPerLiter : 450.0f;
    float litersInPeriod = (float)pulses / pPerL;

    // Calculate instantaneous flow rate in L/min
    currentFlowRate = (litersInPeriod * 60000.0f) / (float)dt;

    // Daily & lifetime accumulation
    todayLiters += litersInPeriod;
    totalLiters += litersInPeriod;

    // Check for day rollover (reset today's consumption at midnight)
    if (timeinfo.tm_year > 100) { // Time valid
        int currentDay = timeinfo.tm_mday;
        if (lastObservedDay != -1 && currentDay != lastObservedDay) {
            todayLiters = 0.0f;
        }
        lastObservedDay = currentDay;
    }

    // Session volume accumulation
    bool anyValve = isAnyValveActive();
    bool anyPump  = isAnyPumpActive();
    bool activeSession = isWateringActive() || anyValve || anyPump;

    if (activeSession) {
        if (!wasWateringActive) {
            // New watering run started -> reset session counter
            sessionLiters = 0.0f;
            wasWateringActive = true;
        }
        sessionLiters += litersInPeriod;
    } else {
        if (wasWateringActive) {
            wasWateringActive = false; // Preserve sessionLiters as last session summary
        }
    }

    // 1. Leakage / Pipe-Burst Watchdog (Unintended flow without open valves)
    if (config.flow.leakDetection && !emergencyActive) {
        if (!anyValve && currentFlowRate >= config.flow.minFlowThreshold) {
            unintendedFlowDurationMs += dt;
            if (unintendedFlowDurationMs >= (unsigned long)config.flow.leakFlowWithoutDemandTimeout * 1000UL) {
                currentLeakAlert = LEAK_ALERT_UNINTENDED_FLOW;
                printFormatted("⚠ LEAK ALERT: Flow of %.2f L/min without active valves for %d s! Emergency Stop triggered.\n",
                               currentFlowRate, config.flow.leakFlowWithoutDemandTimeout);
                handleEmergency();
            }
        } else {
            unintendedFlowDurationMs = 0;
        }
    } else {
        unintendedFlowDurationMs = 0;
    }

    // 2. Pump Dry-Run Watchdog (Pump active but NO flow measured)
    if (config.flow.dryRunProtection && !emergencyActive) {
        if (anyPump && currentFlowRate < config.flow.minFlowThreshold) {
            noFlowDurationMs += dt;
            if (noFlowDurationMs >= (unsigned long)config.flow.leakNoFlowTimeout * 1000UL) {
                currentLeakAlert = LEAK_ALERT_DRY_RUN;
                printFormatted("⚠ DRY RUN ALERT: Pump running without water flow for %d s! Emergency Stop triggered to protect pump.\n",
                               config.flow.leakNoFlowTimeout);
                handleEmergency();
            }
        } else {
            noFlowDurationMs = 0;
        }
    } else {
        noFlowDurationMs = 0;
    }
}

float getFlowRate() {
    return (config.flow.enabled && currentAttachedPin >= 0) ? currentFlowRate : 0.0f;
}

float getTodayLiters() {
    return todayLiters;
}

float getTotalLiters() {
    return totalLiters;
}

float getSessionLiters() {
    return sessionLiters;
}

int getLeakAlert() {
    return static_cast<int>(currentLeakAlert);
}

void clearLeakAlert() {
    currentLeakAlert = LEAK_ALERT_NONE;
    unintendedFlowDurationMs = 0;
    noFlowDurationMs = 0;
}

void resetFlowCounters(bool resetTotal) {
    todayLiters = 0.0f;
    sessionLiters = 0.0f;
    if (resetTotal) {
        totalLiters = 0.0f;
    }
}
