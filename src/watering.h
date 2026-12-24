#ifndef WATERING_H
#define WATERING_H

#include <Arduino.h>

#include "config.h"

// Watering origin is defined in config.h

// Watering sequence state machine
enum class WateringSubPhase : uint8_t { Init, PumpLead, Watering, PumpLag, Delay, Done };

struct WateringSequence {
    WateringOrigin origin = WateringOrigin::None;
    int channelOrder[MAX_CHANNELS];  // channel indices in order, -1 = end
    int durations[MAX_CHANNELS];     // duration per step (minutes)
    int stepCount   = 0;
    int currentStep = -1;

    WateringSubPhase subPhase = WateringSubPhase::Init;
    uint32_t phaseStartMillis = 0;  // when the current subPhase started

    int endTime          = -1;  // HHMM of current step end (for Watering phase)
    uint32_t startMillis = 0;   // overall sequence start millis
    bool active          = false;

    // Synchronous (parallel) watering state
    bool isParallel                           = false;
    uint32_t channelStartMillis[MAX_CHANNELS] = {0};
    uint32_t channelDurationMs[MAX_CHANNELS]  = {0};
    bool channelFinished[MAX_CHANNELS]        = {false};
};

extern WateringSequence wateringSeq;
extern bool emergencyActive;

// Control
void startWateringSequence(const int* channels, const int* durations, int count,
                           WateringOrigin origin);
void stopWatering();
void processWateringState();  // call from loop
bool isWateringActive();
bool isWaterRestrictionActive();

// Override for manual watering
extern bool manualOverrideRestriction;

// Logic
void timerLogic();
void timetableLogic();
void securityCheck();

// Emergency
bool handleEmergency();
void releaseEmergency();

// Frost protection
void checkFrostValveProtection();

// Logging
void addWateringLog(int channelIdx, int startTime, int endTime, int durationMin,
                    WateringOrigin origin);

#endif  // WATERING_H
