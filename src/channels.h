#ifndef CHANNELS_H
#define CHANNELS_H

#include <Arduino.h>

#include "config.h"

// Runtime state per channel
struct ChannelState {
    bool active           = false;
    int startTime         = -1;  // HHMM when activated, -1 = idle
    int endTime           = -1;  // HHMM expected end, -1 = manual/indefinite
    uint32_t startMillis  = 0;   // millis() at activation
    WateringOrigin origin = WateringOrigin::None;
    // Button debouncing
    unsigned long lastDebounce = 0;
    int lastRead               = HIGH;
    int buttonState            = HIGH;
    // Button press timing
    unsigned long pressStartMillis = 0;
    bool longPressTriggered        = false;
};

extern ChannelState channelStates[MAX_CHANNELS];

// Lifecycle
void initChannelPins();
void reinitChannelPins();

// Channel control
void activateChannel(int index, WateringOrigin origin = WateringOrigin::Web);
void deactivateChannel(int index);
void deactivateAllChannels();
void toggleChannel(int index, WateringOrigin origin = WateringOrigin::Web);
bool isChannelActive(int index);
bool isAnyValveActive();
bool isAnyPumpActive();

// Pump helpers
int getPumpForChannel(int channelIndex);
void activatePumpForChannel(int channelIndex, WateringOrigin origin = WateringOrigin::Web);
void deactivatePumpIfUnused();

// Physical buttons
void checkButtons();

// GPIO outputs (call every loop iteration)
void applyChannelOutputs();

// Pin validation
bool isValidOutputPin(int pin);
bool isValidInputPin(int pin);
bool isPinInUse(int pin, int excludeChannelIndex = -1, int excludeSensorIndex = -1,
                bool excludeStatusLed = false, bool excludeFlow = false);
String getPinWarning(int pin, const char* purpose);

#endif  // CHANNELS_H
