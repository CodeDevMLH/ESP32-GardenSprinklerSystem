#include "channels.h"

#include <WiFi.h>

#include "WebSerialUtils.h"
#include "configuration.h"
#include "mqtt_client.h"
#include "ntp.h"
#include "watering.h"
#include "wifi_portal.h"

extern bool otaInProgress;  // Defined in webserver.cpp

// Runtime state
ChannelState channelStates[MAX_CHANNELS];
static bool statusLedValid = false;

static const unsigned long DEBOUNCE_DELAY_MS = 50;

// Pin sets that must never be used
// GPIO 6-11 are connected to the internal flash on most ESP32 modules
static const int FLASH_PINS[]    = {6, 7, 8, 9, 10, 11};
static const int FLASH_PIN_COUNT = 6;

// Input-only pins (no internal pull-up, ADC2 on some),  valid for buttons, not relays
static const int INPUT_ONLY_PINS[]    = {34, 35, 36, 39};
static const int INPUT_ONLY_PIN_COUNT = 4;

// Strapping pins, usable but may affect boot behaviour
static const int STRAPPING_PINS[]    = {0, 2, 5, 12, 15};
static const int STRAPPING_PIN_COUNT = 5;

// MARK: Helpers
static bool inArray(int pin, const int* arr, int len) {
    for (int i = 0; i < len; i++) {
        if (arr[i] == pin) return true;
    }
    return false;
}

// MARK: Pin validations
bool isValidOutputPin(int pin) {
    if (pin < 0 || pin > 39) return false;
    if (inArray(pin, FLASH_PINS, FLASH_PIN_COUNT)) return false;
    if (inArray(pin, INPUT_ONLY_PINS, INPUT_ONLY_PIN_COUNT)) return false;
    return true;
}

bool isValidInputPin(int pin) {
    if (pin < 0 || pin > 39) return false;
    if (inArray(pin, FLASH_PINS, FLASH_PIN_COUNT)) return false;
    return true;
}

bool isPinInUse(int pin, int excludeChannelIndex, int excludeSensorIndex, bool excludeStatusLed,
                bool excludeFlow) {
    if (pin < 0) return false;
    if (!excludeStatusLed && config.sys.statusLedEnabled && config.sys.statusLedPin == pin)
        return true;
    if (!excludeFlow && config.flow.enabled && config.flow.pin == pin) return true;
    for (int i = 0; i < config.channelCount; i++) {
        if (i == excludeChannelIndex) continue;
        const auto& ch = config.channels[i];
        if (ch.relayPin == pin || ch.buttonPin == pin || ch.ledPin == pin) return true;
    }
    for (int i = 0; i < config.sensorCount; i++) {
        if (i == excludeSensorIndex) continue;
        const auto& s = config.sensors[i];
        if (s.dataPin == pin || s.powerPin == pin) return true;
    }
    return false;
}

String getPinWarning(int pin, const char* purpose) {
    if (pin < 0) return "";

    String warning = "";

    // Basic hardware warnings
    if (inArray(pin, FLASH_PINS, FLASH_PIN_COUNT)) {
        warning += "GPIO " + String(pin) + " is used by internal flash. Do not use! ";
    }

    bool isOutput = (strcmp(purpose, "relay") == 0 || strcmp(purpose, "led") == 0 ||
                     strcmp(purpose, "power") == 0 || strcmp(purpose, "status_led") == 0);
    if (isOutput && inArray(pin, INPUT_ONLY_PINS, INPUT_ONLY_PIN_COUNT)) {
        warning +=
            "GPIO " + String(pin) + " is input-only, cannot be used for " + String(purpose) + "! ";
    }

    if (inArray(pin, STRAPPING_PINS, STRAPPING_PIN_COUNT)) {
        warning += "GPIO " + String(pin) + " is a strapping pin, may affect boot behaviour. ";
    }

    // Check for double assignments/conflicts
    String assignedTo = "";
    int useCount      = 0;

    if (config.sys.statusLedEnabled && config.sys.statusLedPin == pin) {
        useCount++;
        assignedTo += "Global Status LED, ";
    }

    for (int i = 0; i < config.channelCount; i++) {
        const auto& ch = config.channels[i];
        if (ch.relayPin == pin) {
            useCount++;
            assignedTo += "Channel " + String(i + 1) + " Relay, ";
        }
        if (ch.buttonPin == pin) {
            useCount++;
            assignedTo += "Channel " + String(i + 1) + " Button, ";
        }
        if (ch.ledPin == pin) {
            useCount++;
            assignedTo += "Channel " + String(i + 1) + " LED, ";
        }
    }

    for (int i = 0; i < config.sensorCount; i++) {
        const auto& s = config.sensors[i];
        if (s.enabled) {
            if (s.dataPin == pin) {
                useCount++;
                assignedTo += "Sensor '" + s.name + "' Data, ";
            }
            if (s.powerPin == pin) {
                useCount++;
                assignedTo += "Sensor '" + s.name + "' Power, ";
            }
        }
    }

    if (config.flow.enabled && config.flow.pin == pin) {
        useCount++;
        assignedTo += "Flow Sensor, ";
    }

    if (useCount > 0) {
        if (assignedTo.endsWith(", ")) {
            assignedTo = assignedTo.substring(0, assignedTo.length() - 2);
        }
        if (useCount > 1) {
            warning += "CONFLICT: GPIO " + String(pin) +
                       " is assigned to multiple resources: " + assignedTo;
        } else {
            warning += "GPIO " + String(pin) + " is assigned to: " + assignedTo;
        }
    }

    warning.trim();
    return warning;
}

// MARK: Pin initialisation
void initChannelPins() {
    // Initialize global status LED
    statusLedValid = false;
    if (config.sys.statusLedEnabled && config.sys.statusLedPin >= 0 &&
        isValidOutputPin(config.sys.statusLedPin) &&
        !isPinInUse(config.sys.statusLedPin, -1, -1, true)) {
        pinMode(config.sys.statusLedPin, OUTPUT);
        digitalWrite(config.sys.statusLedPin, LOW);
        statusLedValid = true;
    }

    // Always initialize all relay pins to OFF, even for disabled channels,
    // uninitialised GPIO pins float and can trigger relay modules...
    for (int i = 0; i < MAX_CHANNELS; i++) {
        const auto& ch = config.channels[i];

        // Always set relay pin to known OFF state
        if (ch.relayPin >= 0 && isValidOutputPin(ch.relayPin)) {
            pinMode(ch.relayPin, OUTPUT);
            digitalWrite(ch.relayPin, LOW);
        }
        // Always set LED pin to OFF
        if (ch.ledPin >= 0 && isValidOutputPin(ch.ledPin)) {
            pinMode(ch.ledPin, OUTPUT);
            digitalWrite(ch.ledPin, LOW);
        }

        // Reset runtime state before reading buttons
        channelStates[i] = ChannelState();

        // Only set up button pin if channel is within active count
        if (i < config.channelCount && ch.buttonPin >= 0 && isValidInputPin(ch.buttonPin)) {
            // GPIO 34-39 are input-only and have no internal pull-up.
            // external pull-up resistor rquired when used as button input.
            // All other GPIO pins use INPUT_PULLUP for safe default.
            if (inArray(ch.buttonPin, INPUT_ONLY_PINS, INPUT_ONLY_PIN_COUNT)) {
                pinMode(ch.buttonPin, INPUT);
                printFormatted(
                    "WARNING: GPIO %d has no internal pull-up. External resistor required!\n",
                    ch.buttonPin);
            } else {
                pinMode(ch.buttonPin, INPUT_PULLUP);
            }
            // Initialize debounce state to CURRENT reading so it doesn't
            // trigger on power up or when no button is connected
            int reading                  = digitalRead(ch.buttonPin);
            channelStates[i].lastRead    = reading;
            channelStates[i].buttonState = reading;
        }
    }
    printFormatted("Initialized %d channel pins (all relays --> OFF)\n", config.channelCount);
}

void reinitChannelPins() {
    // Turn everything off first
    deactivateAllChannels();
    initChannelPins();
}

// MARK: Channel controls
void activateChannel(int index, WateringOrigin origin) {
    if (index < 0 || index >= config.channelCount) return;
    if (channelStates[index].active) return;  // Prevent duplicate logs
    // enabled only blocks scheduled activation, not manual toggle
    channelStates[index].active      = true;
    channelStates[index].origin      = origin;
    channelStates[index].startTime   = getCurrentTimeInt();
    channelStates[index].startMillis = millis();

    // Trigger pump linkage for manual activation
    if (config.automation.startPumpOnValveStart && !wateringSeq.active &&
        config.channels[index].type == ChannelType::Valve) {
        activatePumpForChannel(index, origin);
    }

    MQTTClient::publishChannelState(index);
}

void deactivateChannel(int index) {
    if (index < 0 || index >= config.channelCount) return;
    if (!channelStates[index].active) return;  // Prevent duplicate logs

    // Log if it was a manual toggle > 30 seconds
    if (channelStates[index].startMillis > 0) {
        bool isManual = (!wateringSeq.active || wateringSeq.currentStep < 0 ||
                         wateringSeq.channelOrder[wateringSeq.currentStep] != index);
        if (isManual) {
            uint32_t elapsedMs = millis() - channelStates[index].startMillis;
            if (elapsedMs >= 30000) {
                int durationMin = (elapsedMs + 30000) / 60000;
                if (durationMin < 1) durationMin = 1;
                addWateringLog(index, channelStates[index].startTime, getCurrentTimeInt(),
                               durationMin, channelStates[index].origin);
            }
        }
    }

    channelStates[index].active      = false;
    channelStates[index].origin      = WateringOrigin::None;
    channelStates[index].startTime   = -1;
    channelStates[index].endTime     = -1;
    channelStates[index].startMillis = 0;

    // If a pump is deactivated, and stopValvesOnPumpStop is true, deactivate all assigned valves
    if (config.automation.stopValvesOnPumpStop &&
        config.channels[index].type == ChannelType::Pump) {
        for (int v = 0; v < config.channelCount; v++) {
            if (config.channels[v].type == ChannelType::Valve &&
                config.channels[v].pumpChannelIndex == index) {
                if (channelStates[v].active) {
                    deactivateChannel(v);
                }
            }
        }
    }

    // Trigger pump linkage for manual deactivation
    if (config.automation.startPumpOnValveStart && !wateringSeq.active &&
        config.channels[index].type == ChannelType::Valve) {
        deactivatePumpIfUnused();
    }

    MQTTClient::publishChannelState(index);
}

void deactivateAllChannels() {
    for (int i = 0; i < config.channelCount; i++) {
        deactivateChannel(i);
    }
}

void toggleChannel(int index, WateringOrigin origin) {
    if (index < 0 || index >= config.channelCount) return;
    if (channelStates[index].active) {
        deactivateChannel(index);
    } else {
        activateChannel(index, origin);
    }
}

bool isChannelActive(int index) {
    if (index < 0 || index >= config.channelCount) return false;
    return channelStates[index].active;
}

bool isAnyValveActive() {
    for (int i = 0; i < config.channelCount; i++) {
        if (config.channels[i].type == ChannelType::Valve && channelStates[i].active) {
            return true;
        }
    }
    return false;
}

bool isAnyPumpActive() {
    for (int i = 0; i < config.channelCount; i++) {
        if (config.channels[i].type == ChannelType::Pump && channelStates[i].active) {
            return true;
        }
    }
    return false;
}

// MARK: Pump helpers
int getPumpForChannel(int channelIndex) {
    if (channelIndex < 0 || channelIndex >= config.channelCount) return -1;
    return config.channels[channelIndex].pumpChannelIndex;
}

void activatePumpForChannel(int channelIndex, WateringOrigin origin) {
    int pumpIdx = getPumpForChannel(channelIndex);
    if (pumpIdx >= 0 && pumpIdx < config.channelCount) {
        if (!channelStates[pumpIdx].active) {
            activateChannel(pumpIdx, origin);
            printFormatted("Pump '%s' activated for channel '%s' (Origin: %d)\n",
                           config.channels[pumpIdx].name.c_str(),
                           config.channels[channelIndex].name.c_str(), static_cast<int>(origin));
        }
    }
}

void deactivatePumpIfUnused() {
    // For each pump channel, check if any valve still references it and is active
    for (int p = 0; p < config.channelCount; p++) {
        if (config.channels[p].type != ChannelType::Pump) continue;
        if (!channelStates[p].active) continue;

        bool needed = false;
        for (int v = 0; v < config.channelCount; v++) {
            if (v == p) continue;
            if (config.channels[v].pumpChannelIndex == p && channelStates[v].active) {
                needed = true;
                break;
            }
        }
        if (!needed) {
            deactivateChannel(p);
            printFormatted("Pump '%s' deactivated (no active valves)\n",
                           config.channels[p].name.c_str());
        }
    }
}

// MARK: Physical buttons
void checkButtons() {
    for (int i = 0; i < config.channelCount; i++) {
        const auto& ch = config.channels[i];
        if (!ch.enabled || ch.buttonPin < 0) continue;

        auto& state = channelStates[i];
        int reading = digitalRead(ch.buttonPin);

        if (reading != state.lastRead) {
            state.lastDebounce = millis();
        }

        if ((millis() - state.lastDebounce) > DEBOUNCE_DELAY_MS) {
            if (reading != state.buttonState) {
                state.buttonState = reading;
                if (state.buttonState == LOW) {
                    state.pressStartMillis   = millis();
                    state.longPressTriggered = false;
                } else {
                    // Button released
                    if (!state.longPressTriggered) {
                        // Short press action
                        if (emergencyActive) {
                            printFormatted("Button press ignored: Emergency stop active!\n");
                        } else if (config.sys.buttonLock) {
                            printFormatted("Button press ignored: Button lock active!\n");
                        } else {
                            toggleChannel(i, WateringOrigin::Button);
                            printFormatted("Button pressed: %s → %s (Source: Physical Button)\n",
                                           ch.name.c_str(), state.active ? "ON" : "OFF");
                        }
                    }
                }
            }

            // Detect long press (>3 seconds hold)
            if (state.buttonState == LOW && !state.longPressTriggered) {
                if ((millis() - state.pressStartMillis) >= 3000) {
                    state.longPressTriggered = true;
                    if (emergencyActive) {
                        releaseEmergency();
                        printFormatted("Emergency stop released via long press on button %s\n",
                                       ch.name.c_str());
                    } else if (config.sys.buttonLock) {
                        printFormatted("Button long press ignored: Button lock active!\n");
                    }
                }
            }
        }
        state.lastRead = reading;
    }
}

void applyChannelOutputs() {
    // Determine current system states
    bool isOta           = otaInProgress;
    bool isEmergency     = emergencyActive;
    bool isWifiConnected = (WiFi.status() == WL_CONNECTED);
    bool isApActive      = (WiFi.getMode() & WIFI_AP);
    bool isConnecting    = !isWifiConnected && !isApActive;

    // Time-based phase variables
    bool otaBlinkPhase          = (millis() / 50) % 2 == 0;
    bool emergencyBlinkPhase    = (millis() / 150) % 2 == 0;
    bool connectingBlinkPhase   = (millis() / 500) % 2 == 0;
    bool apEvenPhase            = (millis() / 500) % 2 == 0;
    bool autoWateringBlinkPhase = (millis() / 500) % 2 == 0;

    // Determine if current watering is auto-triggered (for normal operation LED blink)
    bool isAutoWatering = wateringSeq.active && (wateringSeq.origin == WateringOrigin::Timer ||
                                                 wateringSeq.origin == WateringOrigin::Timetable);

    // Track if any channel is active
    bool isAnyChannelActive = false;

    for (int i = 0; i < MAX_CHANNELS; i++) {
        const auto& ch = config.channels[i];
        bool isActive  = (i < config.channelCount) && channelStates[i].active;
        if (isActive) isAnyChannelActive = true;
        int relayLevel = isActive ? HIGH : LOW;

        // Relay always follows active state
        if (ch.relayPin >= 0 && isValidOutputPin(ch.relayPin)) {
            digitalWrite(ch.relayPin, relayLevel);
        }

        // Apply visual feedback to status LED
        if (ch.ledPin >= 0 && isValidOutputPin(ch.ledPin)) {
            if (isOta) {
                // OTA Update: rapid strobe
                digitalWrite(ch.ledPin, otaBlinkPhase ? HIGH : LOW);
            } else if (isEmergency) {
                // Emergency Stop: fast synchronous blinking for all connected LEDs
                digitalWrite(ch.ledPin, emergencyBlinkPhase ? HIGH : LOW);
            } else if (!isWifiConnected && isApActive && WiFiPortal::isPortalActive() &&
                       !config.sys.offlineMode) {
                // Setup Portal Mode: alternating chase blink while awaiting WiFi configuration
                bool ledOn = (i % 2 == 0) ? apEvenPhase : !apEvenPhase;
                digitalWrite(ch.ledPin, ledOn ? HIGH : LOW);
            } else if (isConnecting) {
                // WiFi Connecting: slow synchronous blinking
                digitalWrite(ch.ledPin, connectingBlinkPhase ? HIGH : LOW);
            } else {
                // Normal Operation: LED follows channel state, blinking if part of automated
                // watering
                if (isActive) {
                    if (isAutoWatering) {
                        digitalWrite(ch.ledPin, autoWateringBlinkPhase ? HIGH : LOW);
                    } else {
                        digitalWrite(ch.ledPin, HIGH);
                    }
                } else {
                    digitalWrite(ch.ledPin, LOW);
                }
            }
        }
    }

    // Apply global status LED
    if (statusLedValid) {
        int pin = config.sys.statusLedPin;
        if (isOta) {
            digitalWrite(pin, otaBlinkPhase ? HIGH : LOW);
        } else if (isEmergency) {
            digitalWrite(pin, emergencyBlinkPhase ? HIGH : LOW);
        } else if (isApActive && !isWifiConnected) {
            // AP Mode (Config Portal): medium blink
            digitalWrite(pin, apEvenPhase ? HIGH : LOW);
        } else if (isConnecting) {
            // WiFi Connecting: slow blink
            digitalWrite(pin, connectingBlinkPhase ? HIGH : LOW);
        } else {
            // Normal Operation: ON when watering, otherwise heartbeat double-flash
            if (isAnyChannelActive) {
                digitalWrite(pin, HIGH);
            } else {
                // Heartbeat: short double flash every 5 seconds to show it's alive
                unsigned long m = millis() % 5000;
                if (m < 60 || (m > 180 && m < 240)) {
                    digitalWrite(pin, HIGH);
                } else {
                    digitalWrite(pin, LOW);
                }
            }
        }
    }
}
