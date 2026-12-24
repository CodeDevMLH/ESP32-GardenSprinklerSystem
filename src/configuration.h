#ifndef CONFIGURATION_H
#define CONFIGURATION_H

#include <Arduino.h>
#include <ArduinoJson.h>
#include <FS.h>
#include <LittleFS.h>

#include "config.h"
#include "WebSerialUtils.h"

extern Config config;
extern const char* configFilePath;

bool saveConfig(const char* path);
bool loadConfig(const char* path);
bool resetConfig();
void requestSaveConfig();
void processPendingConfigSave();
bool flushConfigNow();

// Helpers exposed for webserver
const char* channelTypeName(ChannelType type);
const char* sensorTypeName(SensorType type);
ChannelType channelTypeFromInt(int v);

#endif  // CONFIGURATION_H
