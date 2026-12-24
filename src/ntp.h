#ifndef NTP_H
#define NTP_H

#include <Arduino.h>
#include <WiFi.h>
#include <time.h>

#include "configuration.h"

extern struct tm timeinfo;

// NTP sync
bool syncTimeWithNTP();
bool updateLocaleTime();
bool isTimeToSync(int hour, int minute);
void initTimezone();
void setManualTime(uint32_t epochTime);

// Time accessors
int getCurrentTimeInt();  // HHMM format
int getHour();
int getMinute();
int getDayOfWeek();  // 0=Sunday ... 6=Saturday (tm_wday)
int getDayIndex();   // 0=Monday ... 6=Sunday (for config.days[])
String getDayNameShort();

// Time calculations
int convertTimeToInt(const String& timeStr);
int calculateTime(int time, int duration);
String convertTimeToString(int timeInt);

#endif  // NTP_H