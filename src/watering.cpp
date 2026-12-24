#include "watering.h"

#include "WebSerialUtils.h"
#include "channels.h"
#include "configuration.h"
#include "flow_sensor.h"
#include "ntp.h"
#include "sensors.h"
#include "weather.h"

WateringSequence wateringSeq;
bool emergencyActive = false;

// Timer state
static bool timerWasStarted = false;
static int timerEndTime     = -1;

// Timetable state
static int lastTriggeredScheduleTime = -1;

// Override for manual watering during restriction
bool manualOverrideRestriction = false;

// MARK: Watering log helper
void addWateringLog(int channelIdx, int startTime, int endTime, int durationMin,
                    WateringOrigin origin) {
    WateringLogEntry& entry = config.log[config.logHead];
    // Date as YYYYMMDD
    entry.date = (timeinfo.tm_year + 1900) * 10000 + (timeinfo.tm_mon + 1) * 100 + timeinfo.tm_mday;
    entry.startTime       = startTime;
    entry.endTime         = endTime;
    entry.channelIndex    = channelIdx;
    entry.durationMinutes = durationMin;
    entry.origin          = static_cast<uint8_t>(origin);

    config.logHead = (config.logHead + 1) % MAX_LOG_ENTRIES;
    if (config.logCount < MAX_LOG_ENTRIES) config.logCount++;
}

// MARK: Start a watering sequence
void startWateringSequence(const int* channels, const int* durations, int count,
                           WateringOrigin origin) {
    if (emergencyActive) {
        println("Cannot start watering - emergency stop active");
        return;
    }

    // Check Water Restriction (only for automatic triggers, unless manually overridden)
    bool isAutomatic = (origin == WateringOrigin::Timetable);
    if (isAutomatic && !manualOverrideRestriction && isWaterRestrictionActive()) {
        println(
            "Watering blocked due to active water restriction (temperature/time limits exceeded).");
        return;
    }

    // Manual starts override the restriction for this sequence
    if (!isAutomatic) {
        manualOverrideRestriction = true;
    }

    if (count <= 0 || count > MAX_CHANNELS) return;

    wateringSeq.origin      = origin;
    wateringSeq.stepCount   = count;
    wateringSeq.active      = true;
    wateringSeq.startMillis = millis();

    for (int i = 0; i < count; i++) {
        wateringSeq.channelOrder[i] = channels[i];
        wateringSeq.durations[i]    = durations[i];
    }
    for (int i = count; i < MAX_CHANNELS; i++) {
        wateringSeq.channelOrder[i] = -1;
        wateringSeq.durations[i]    = 0;
    }

    wateringSeq.currentStep = 0;
    wateringSeq.subPhase    = WateringSubPhase::Init;
    wateringSeq.endTime     = -1;
    wateringSeq.isParallel  = config.automation.synchronousWatering;
    for (int i = 0; i < MAX_CHANNELS; i++) {
        wateringSeq.channelFinished[i]    = false;
        wateringSeq.channelStartMillis[i] = 0;
        wateringSeq.channelDurationMs[i]  = 0;
    }

    // Process immediately
    processWateringState();
}

// MARK: Stop all watering
void stopWatering() {
    deactivateAllChannels();

    wateringSeq.active      = false;
    wateringSeq.currentStep = -1;
    wateringSeq.endTime     = -1;
    wateringSeq.origin      = WateringOrigin::None;
    wateringSeq.subPhase    = WateringSubPhase::Init;
    wateringSeq.isParallel  = false;
    for (int i = 0; i < MAX_CHANNELS; i++) {
        wateringSeq.channelFinished[i]    = false;
        wateringSeq.channelStartMillis[i] = 0;
        wateringSeq.channelDurationMs[i]  = 0;
    }
    manualOverrideRestriction = false;

    timerWasStarted = false;
    timerEndTime    = -1;

    deactivatePumpIfUnused();
    println("Watering stopped");
}

// MARK: Process watering state machine
// (called every loop iteration)
static void processParallelWateringState() {
    int now = getCurrentTimeInt();
    if (now < 0) return;

    uint32_t msPassed = millis() - wateringSeq.phaseStartMillis;

    switch (wateringSeq.subPhase) {
        case WateringSubPhase::Init: {
            int maxDur = 0;
            for (int i = 0; i < wateringSeq.stepCount; i++) {
                int ch = wateringSeq.channelOrder[i];
                if (ch < 0) continue;
                int baseDur = wateringSeq.durations[i];
                int adjDur  = (baseDur * config.automation.seasonalAdjust) / 100;
                if (adjDur <= 0 && baseDur > 0) adjDur = 1;
                wateringSeq.channelDurationMs[i] = (uint32_t)adjDur * 60000UL;
                wateringSeq.channelFinished[i]   = false;
                if (adjDur > maxDur) maxDur = adjDur;
            }
            wateringSeq.endTime = calculateTime(now, maxDur);

            if (config.automation.pumpLeadTime > 0) {
                for (int i = 0; i < wateringSeq.stepCount; i++) {
                    int ch = wateringSeq.channelOrder[i];
                    if (ch >= 0) activatePumpForChannel(ch);
                }
                wateringSeq.subPhase         = WateringSubPhase::PumpLead;
                wateringSeq.phaseStartMillis = millis();
                printFormatted("Parallel watering: Pump lead time started (%d sec)\n",
                               config.automation.pumpLeadTime);
            } else {
                wateringSeq.subPhase         = WateringSubPhase::Watering;
                wateringSeq.phaseStartMillis = millis();
                uint32_t startMs             = millis();
                for (int i = 0; i < wateringSeq.stepCount; i++) {
                    int ch = wateringSeq.channelOrder[i];
                    if (ch >= 0 && wateringSeq.channelDurationMs[i] > 0) {
                        activateChannel(ch, wateringSeq.origin);
                        activatePumpForChannel(ch);
                        wateringSeq.channelStartMillis[i] = startMs;
                        int adjDurMin             = wateringSeq.channelDurationMs[i] / 60000UL;
                        channelStates[ch].endTime = calculateTime(now, adjDurMin);
                        printFormatted("Parallel watering started: channel '%s' for %d min\n",
                                       config.channels[ch].name.c_str(), adjDurMin);
                    } else {
                        wateringSeq.channelFinished[i] = true;
                    }
                }
            }
            break;
        }

        case WateringSubPhase::PumpLead: {
            if (msPassed >= (uint32_t)config.automation.pumpLeadTime * 1000UL) {
                wateringSeq.subPhase         = WateringSubPhase::Watering;
                wateringSeq.phaseStartMillis = millis();
                uint32_t startMs             = millis();
                for (int i = 0; i < wateringSeq.stepCount; i++) {
                    int ch = wateringSeq.channelOrder[i];
                    if (ch >= 0 && wateringSeq.channelDurationMs[i] > 0) {
                        activateChannel(ch, wateringSeq.origin);
                        activatePumpForChannel(ch);
                        wateringSeq.channelStartMillis[i] = startMs;
                        int adjDurMin             = wateringSeq.channelDurationMs[i] / 60000UL;
                        channelStates[ch].endTime = calculateTime(now, adjDurMin);
                        printFormatted("Parallel watering started: channel '%s' for %d min\n",
                                       config.channels[ch].name.c_str(), adjDurMin);
                    } else {
                        wateringSeq.channelFinished[i] = true;
                    }
                }
            }
            break;
        }

        case WateringSubPhase::Watering: {
            bool allDone   = true;
            uint32_t nowMs = millis();
            for (int i = 0; i < wateringSeq.stepCount; i++) {
                int ch = wateringSeq.channelOrder[i];
                if (ch < 0 || wateringSeq.channelFinished[i]) continue;

                if ((nowMs - wateringSeq.channelStartMillis[i]) >=
                    wateringSeq.channelDurationMs[i]) {
                    int savedStartTime = channelStates[ch].startTime;
                    int durMin         = wateringSeq.channelDurationMs[i] / 60000UL;
                    deactivateChannel(ch);
                    addWateringLog(ch, savedStartTime, now, durMin, wateringSeq.origin);
                    wateringSeq.channelFinished[i] = true;
                    printFormatted("Parallel channel '%s' finished (%d min)\n",
                                   config.channels[ch].name.c_str(), durMin);
                } else {
                    allDone = false;
                }
            }

            if (allDone) {
                if (config.automation.pumpLagTime > 0) {
                    wateringSeq.subPhase         = WateringSubPhase::PumpLag;
                    wateringSeq.phaseStartMillis = millis();
                    printFormatted("Parallel watering: Pump lag time started (%d sec)\n",
                                   config.automation.pumpLagTime);
                } else {
                    deactivatePumpIfUnused();
                    stopWatering();
                    println("Parallel watering sequence complete");
                }
            }
            break;
        }

        case WateringSubPhase::PumpLag: {
            if (msPassed >= (uint32_t)config.automation.pumpLagTime * 1000UL) {
                deactivatePumpIfUnused();
                stopWatering();
                println("Parallel watering sequence complete after pump lag");
            }
            break;
        }

        default:
            break;
    }
}

// MARK: Process state machine
// (call from loop)
void processWateringState() {
    if (emergencyActive || !wateringSeq.active) return;

    // Check restriction abort
    if (config.automation.waterRestrictionAbortActive && !manualOverrideRestriction &&
        isWaterRestrictionActive()) {
        println("Watering aborted: Water restriction condition was met mid-cycle!");
        stopWatering();
        return;
    }

    if (wateringSeq.isParallel) {
        processParallelWateringState();
        return;
    }

    int now = getCurrentTimeInt();
    if (now < 0) return;

    if (wateringSeq.currentStep >= wateringSeq.stepCount) {
        stopWatering();
        println("Watering sequence complete");
        return;
    }

    int currentCh = wateringSeq.channelOrder[wateringSeq.currentStep];
    if (currentCh < 0) {
        stopWatering();
        return;
    }

    // Apply Seasonal Adjust (percentage)
    int baseDur = wateringSeq.durations[wateringSeq.currentStep];
    int adjDur  = (baseDur * config.automation.seasonalAdjust) / 100;
    if (adjDur <= 0 && baseDur > 0) adjDur = 1;  // Minimum 1 minute if original was > 0

    uint32_t msPassed = millis() - wateringSeq.phaseStartMillis;

    // Determine if need lead/lag time
    bool isFirstStep  = (wateringSeq.currentStep == 0);
    bool hasNextValid = false;
    for (int i = wateringSeq.currentStep + 1; i < wateringSeq.stepCount; i++) {
        if (wateringSeq.channelOrder[i] >= 0 && wateringSeq.durations[i] > 0) {
            hasNextValid = true;
            break;
        }
    }
    bool isLastActiveStep = !hasNextValid;

    // Only do Lead if it's the very first step, OR had a pause between zones (pump was off)
    bool doLead = isFirstStep || config.automation.channelDelay > 0;
    // Only do Lag if it's the very last step, OR will pause between zones (pump will turn off)
    bool doLag = isLastActiveStep || config.automation.channelDelay > 0;

    switch (wateringSeq.subPhase) {
        case WateringSubPhase::Init:
            wateringSeq.endTime = calculateTime(now, adjDur);
            if (config.automation.pumpLeadTime > 0 && doLead) {
                activatePumpForChannel(currentCh);
                wateringSeq.subPhase         = WateringSubPhase::PumpLead;
                wateringSeq.phaseStartMillis = millis();
                printFormatted("Pump lead time started for '%s' (%d sec)\n",
                               config.channels[currentCh].name.c_str(),
                               config.automation.pumpLeadTime);
            } else {
                wateringSeq.subPhase         = WateringSubPhase::Watering;
                wateringSeq.phaseStartMillis = millis();
                activateChannel(currentCh, wateringSeq.origin);
                activatePumpForChannel(currentCh);
                deactivatePumpIfUnused();  // Turn off pump if previous channel used it and this one
                                           // doesn't
                printFormatted(
                    "Watering started: channel '%s' for %d min (until %04d) [Adjust: %d%%]\n",
                    config.channels[currentCh].name.c_str(), adjDur, wateringSeq.endTime,
                    config.automation.seasonalAdjust);
            }
            break;

        case WateringSubPhase::PumpLead:
            if (msPassed >= (uint32_t)config.automation.pumpLeadTime * 1000UL) {
                wateringSeq.subPhase         = WateringSubPhase::Watering;
                wateringSeq.phaseStartMillis = millis();
                activateChannel(currentCh, wateringSeq.origin);
                printFormatted(
                    "Watering started: channel '%s' for %d min (until %04d) [Adjust: %d%%]\n",
                    config.channels[currentCh].name.c_str(), adjDur, wateringSeq.endTime,
                    config.automation.seasonalAdjust);
            }
            break;

        case WateringSubPhase::Watering:
            if (msPassed >= (uint32_t)adjDur * 60000UL) {
                int savedStartTime = channelStates[currentCh].startTime;
                deactivateChannel(currentCh);
                addWateringLog(currentCh, savedStartTime, now, adjDur, wateringSeq.origin);
                printFormatted("Channel '%s' finished\n", config.channels[currentCh].name.c_str());

                if (config.automation.pumpLagTime > 0 && doLag) {
                    wateringSeq.subPhase         = WateringSubPhase::PumpLag;
                    wateringSeq.phaseStartMillis = millis();
                    printFormatted("Pump lag time started (%d sec)\n",
                                   config.automation.pumpLagTime);
                } else {
                    if (doLag) {
                        deactivatePumpIfUnused();  // Turn off pump if pausing/stopping
                    }
                    wateringSeq.subPhase         = WateringSubPhase::Delay;
                    wateringSeq.phaseStartMillis = millis();
                }
            }
            break;

        case WateringSubPhase::PumpLag:
            if (msPassed >= (uint32_t)config.automation.pumpLagTime * 1000UL) {
                deactivatePumpIfUnused();  // Turn off pump after lag
                wateringSeq.subPhase         = WateringSubPhase::Delay;
                wateringSeq.phaseStartMillis = millis();
            }
            break;

        case WateringSubPhase::Delay:
            if (msPassed >= (uint32_t)config.automation.channelDelay * 1000UL) {
                wateringSeq.currentStep++;
                wateringSeq.subPhase = WateringSubPhase::Init;
                processWateringState();  // Immediately process next Init
            }
            break;

        default:
            break;
    }
}

bool isWateringActive() { return wateringSeq.active; }

// MARK: Water Restriction Logic
bool isWaterRestrictionActive() {
    if (!config.automation.waterRestrictionEnabled) return false;
    if (timeinfo.tm_year <= 116) return false;  // Time not yet synced

    int currentHM = timeinfo.tm_hour * 100 + timeinfo.tm_min;
    if (currentHM >= config.automation.waterRestrictionStartTime &&
        currentHM < config.automation.waterRestrictionEndTime) {
        float temp = NAN;
        int source = config.automation.waterRestrictionTempSource;
        if (source == -2) {
            temp = weatherTemp;
        } else if (source == -1) {
            temp = getTemperature();
            if (isnan(temp)) {
                temp = weatherTemp;
            }
        } else if (source >= 0 && source < MAX_SENSORS) {
            SensorReading r = getSensorReading(source);
            if (r.valid) {
                temp = r.temperature;
            }
        }

        if (!isnan(temp) && temp >= config.automation.waterRestrictionTempThreshold) {
            return true;
        }
    }
    return false;
}

// MARK: Timer logic
void timerLogic() {
    if (emergencyActive) return;
    if (wateringSeq.active && wateringSeq.origin == WateringOrigin::Timer) return;

    // Check if scheduled timer should start (catch up to 5 minutes late)
    if (config.timer.timeEnabled && config.timer.time >= 0 && !timerWasStarted) {
        int now = getCurrentTimeInt();
        if (now >= 0) {
            int nowMins = (now / 100) * 60 + (now % 100);
            int tmrMins = (config.timer.time / 100) * 60 + (config.timer.time % 100);
            int diff    = nowMins - tmrMins;

            if (diff >= 0 && diff <= 5) {
                timerWasStarted = true;

                // Collect channels to run
                int channels[MAX_CHANNELS];
                int durations[MAX_CHANNELS];
                int count = 0;

                for (int i = 0; i < MAX_CHANNELS; i++) {
                    int ch = config.timer.selectedChannels[i];
                    if (ch >= 0 && ch < config.channelCount && config.channels[ch].enabled &&
                        config.channels[ch].type == ChannelType::Valve) {
                        channels[count]  = ch;
                        durations[count] = config.timer.duration;
                        count++;
                    }
                }

                if (count > 0) {
                    startWateringSequence(channels, durations, count, WateringOrigin::Timer);
                }
                // Timer is one-shot: disable after it triggers (even if no channels selected)
                config.timer.timeEnabled = false;
                requestSaveConfig();
            }
        }
    }
}

// MARK: Timetable logic
void timetableLogic() {
    if (emergencyActive) return;
    if (!config.automation.automaticMode) return;
    if (wateringSeq.active) return;

    int dayIdx = getDayIndex();
    if (dayIdx < 0) return;

    int now = getCurrentTimeInt();
    if (now < 0) return;

    int nowMins = (now / 100) * 60 + (now % 100);

    // Reset trigger guard after midnight so daily recurring schedules work
    if (nowMins < 5 && lastTriggeredScheduleTime >= 0) {
        lastTriggeredScheduleTime = -1;
    }

    bool anyMatched                   = false;
    int mergedDurations[MAX_CHANNELS] = {0};
    int matchedSchedulesCount         = 0;
    int matchedOnTime                 = -1;

    for (int sIdx = 0; sIdx < MAX_SCHEDULES; sIdx++) {
        const ScheduleConfig& sch = config.schedules[sIdx];
        if (!sch.enabled || sch.onTime < 0) continue;
        if (!sch.activeDays[dayIdx]) continue;

        int schMins = (sch.onTime / 100) * 60 + (sch.onTime % 100);
        int diff    = nowMins - schMins;

        // Catch missed triggers up to 5 minutes late, but don't re-trigger the same schedule
        if (diff >= 0 && diff <= 5 && sch.onTime != lastTriggeredScheduleTime) {
            if (matchedOnTime == -1) {
                matchedOnTime = sch.onTime;
            }
            if (sch.onTime == matchedOnTime) {
                anyMatched = true;
                matchedSchedulesCount++;
                for (int c = 0; c < config.channelCount; c++) {
                    if (config.channels[c].type != ChannelType::Valve) continue;
                    if (!config.channels[c].enabled) continue;
                    if (sch.durations[c] <= 0) continue;

                    // Merge overlapping schedules by taking the maximum duration for each channel
                    if (sch.durations[c] > mergedDurations[c]) {
                        mergedDurations[c] = sch.durations[c];
                    }
                }
            }
        }
    }

    if (!anyMatched) return;

    // matched at least one schedule. Mark its onTime so don't trigger it again.
    lastTriggeredScheduleTime = matchedOnTime;

    // Check precipitation conditions
    if (config.automation.precipitationMode &&
        calculatedRain >= config.automation.precipitationAmount) {
        printFormatted("Timetable skipped - rain %.1f mm >= threshold %.1f mm\n", calculatedRain,
                       config.automation.precipitationAmount);
        return;
    }

    if (config.automation.precipitationModeForecast &&
        rainForecast >= config.automation.precipitationAmountForecast) {
        bool skipDueToProb =
            !config.automation.precipitationProbabilityModeForecast ||
            (weatherPrecipProbMax >= config.automation.precipitationProbabilityForecast);

        if (skipDueToProb) {
            printFormatted(
                "Timetable skipped - forecast rain %.1f mm >= threshold %.1f mm (prob check: %s, "
                "prob: %d%%, thresh: %d%%)\n",
                rainForecast, config.automation.precipitationAmountForecast,
                config.automation.precipitationProbabilityModeForecast ? "active" : "disabled",
                weatherPrecipProbMax, config.automation.precipitationProbabilityForecast);
            return;
        }
    }

    // Check sunset condition
    if (config.automation.mentionSunset && sunsetTime > 0 && now < sunsetTime) {
        println("Timetable skipped - before sunset");
        return;
    }

    // Check frost protection
    if (config.automation.frostProtection) {
        float temp = getTemperature();
        if (!isnan(temp) && temp < config.automation.frostTemperature) {
            printFormatted("Timetable skipped - frost protection (%.1f°C < %.1f°C)\n", temp,
                           config.automation.frostTemperature);
            return;
        }
    }

    // Check rain sensor
    if (config.automation.useRainSensor) {
        bool isRaining = false;
        if (config.automation.rainSensorIndex >= 0 &&
            config.automation.rainSensorIndex < config.sensorCount) {
            SensorReading r = getSensorReading(config.automation.rainSensorIndex);
            if (r.valid && r.rainPercent >= 0) {
                isRaining = (r.rainPercent >= config.automation.rainSensorThreshold);
                printFormatted("Rain sensor (index %d) reading: %d%%\n",
                               config.automation.rainSensorIndex, r.rainPercent);
            }
        } else if (config.automation.rainSensorPin >= 0) {
            int reading = digitalRead(config.automation.rainSensorPin);
            isRaining =
                config.automation.rainSensorActiveHigh ? (reading == HIGH) : (reading == LOW);
        }
        if (isRaining) {
            println("Timetable skipped - rain sensor active");
            return;
        }
    }

    // Check soil moisture
    if (config.automation.soilMoistureMode) {
        int soilVal = getSoilMoisture();
        if (soilVal >= 0 && soilVal >= config.automation.soilMoistureThreshold) {
            printFormatted("Timetable skipped - soil moisture %d%% >= threshold %d%%\n", soilVal,
                           config.automation.soilMoistureThreshold);
            return;
        }
    }

    // Build sequence from merged durations
    int channels[MAX_CHANNELS];
    int durations[MAX_CHANNELS];
    int count = 0;

    for (int c = 0; c < config.channelCount; c++) {
        if (mergedDurations[c] > 0) {
            channels[count]  = c;
            durations[count] = mergedDurations[c];
            count++;
        }
    }

    if (count > 0) {
        startWateringSequence(channels, durations, count, WateringOrigin::Timetable);
        printFormatted("Timetable (Merged %d schedules) started for %s with %d channels\n",
                       matchedSchedulesCount, getDayNameShort().c_str(), count);
    }
}

// MARK: Security check
// (max runtime enforcement)
void securityCheck() {
    if (emergencyActive) return;

    bool valvesDeactivated = false;
    for (int i = 0; i < config.channelCount; i++) {
        if (!channelStates[i].active) continue;
        if (channelStates[i].startMillis == 0) continue;

        int maxTime = config.channels[i].maxRunTime;
        if (maxTime <= 0) continue;

        if (millis() - channelStates[i].startMillis >= (unsigned long)maxTime * 60000UL) {
            printFormatted("Security: Channel '%s' exceeded max runtime (%d min) - stopping\n",
                           config.channels[i].name.c_str(), maxTime);
            deactivateChannel(i);
            valvesDeactivated = true;
        }
    }

    if (valvesDeactivated) {
        deactivatePumpIfUnused();
    }
}

// MARK: Emergency stop
bool handleEmergency() {
    emergencyActive = true;
    stopWatering();
    deactivateAllChannels();
    addWateringLog(-1, getCurrentTimeInt(), getCurrentTimeInt(), 0, WateringOrigin::None);
    println("⚠ EMERGENCY STOP ACTIVATED");
    return true;
}

void releaseEmergency() {
    emergencyActive = false;
    clearLeakAlert();
    // Ensure all channels are in a clean state after emergency
    deactivateAllChannels();
    addWateringLog(-2, getCurrentTimeInt(), getCurrentTimeInt(), 0, WateringOrigin::None);
    println("Emergency stop released - all channels OFF");
}

// MARK: Frost valve protection
void checkFrostValveProtection() {
    if (!config.automation.frostValveProtection) return;
    if (!config.automation.frostProtection) return;

    float temp = getTemperature();
    if (isnan(temp)) return;

    static bool frostValvesOpen = false;

    if (temp < config.automation.frostTemperature && !frostValvesOpen) {
        // Open all valves WITHOUT activating pumps
        for (int i = 0; i < config.channelCount; i++) {
            if (config.channels[i].type == ChannelType::Valve) {
                channelStates[i].active    = true;
                channelStates[i].startTime = getCurrentTimeInt();
                printFormatted("Frost protection: opening valve '%s'\n",
                               config.channels[i].name.c_str());
            }
        }
        frostValvesOpen = true;
    } else if (temp >= config.automation.frostTemperature + 2.0f && frostValvesOpen) {
        // Close valves when temperature is safely above threshold (+2°C hysteresis)
        for (int i = 0; i < config.channelCount; i++) {
            if (config.channels[i].type == ChannelType::Valve) {
                deactivateChannel(i);
            }
        }
        frostValvesOpen = false;
        println("Frost protection: valves closed (temperature safe)");
    }
}
