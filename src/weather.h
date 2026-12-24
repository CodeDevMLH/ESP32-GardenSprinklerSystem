#ifndef WEATHER_H
#define WEATHER_H

#include <Arduino.h>
#include <ArduinoJson.h>
#include <HTTPClient.h>
#include <WiFi.h>

#include "WebSerialUtils.h"
#include "configuration.h"
#include "ntp.h"

extern int sunsetTime;
extern float rain1h;
extern float rain24h;
extern float rainForecast;
extern float calculatedRain;
extern bool weatherApiError;
extern float weatherTemp;
extern float weatherTempMax;
extern float weatherTempMin;
extern int weatherConditionCode;
extern int weatherPrecipProbMax;
extern int weatherPrecipProbMin;
extern String weatherConditionText;
extern time_t lastWeatherUpdateTime;
extern int weatherHumidity;
extern float weatherWindSpeed;
extern float weatherSoilMoisture0to7;
extern float weatherSoilMoisture7to28;
extern float weatherSoilMoisture28to100;
extern float weatherSoilTemp0to7;
extern float weatherSoilTemp7to28;
extern float weatherSoilTemp28to100;

bool updateCalculatedRainDataWithDuration();
bool checkUpdateRainData();
void getWeatherUpdateNow();
int convertSunsetTimeTtoInt(time_t time);
void getWeatherOpenMeteo();

#endif  // WEATHER_H