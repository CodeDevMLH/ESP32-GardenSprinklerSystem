// ESP32 Garden Sprinkler System

#include <Arduino.h>
#include <LittleFS.h>
#include <WiFi.h>

#include "WebSerialUtils.h"
#include "channels.h"
#include "configuration.h"
#include "flow_sensor.h"
#include "mqtt_client.h"
#include "ntp.h"
#include "sensors.h"
#include "watering.h"
#include "weather.h"
#include "webserver.h"
#include "wifi_portal.h"

#if !(defined(ESP32))
#error This code is intended to run on the ESP32 platform! Please check your Tools->Board setting.
#endif

// Forward declarations from webserver.cpp
extern void checkReboot();

// Helper: check if a watering schedule starts within 10 minutes after rebootTime
static bool isScheduleUpcoming(int rebootTime) {
    int dayIdx = getDayIndex();
    if (dayIdx < 0) return false;
    
    int rebootHour = rebootTime / 100;
    int rebootMin = rebootTime % 100;
    int rebootTotalMinutes = rebootHour * 60 + rebootMin;
    
    for (int i = 0; i < MAX_SCHEDULES; i++) {
        const ScheduleConfig& sch = config.schedules[i];
        if (sch.enabled && sch.activeDays[dayIdx] && sch.onTime >= 0) {
            int schHour = sch.onTime / 100;
            int schMin = sch.onTime % 100;
            int schTotalMinutes = schHour * 60 + schMin;
            
            int diff = schTotalMinutes - rebootTotalMinutes;
            if (diff < 0) diff += 24 * 60; // handle wrap around
            
            if (diff >= 0 && diff < 10) {
                return true;
            }
        }
    }
    return false;
}

static bool rebootPending = false;

// Auto reboot check to prevent heap fragmentation
void checkAutoReboot() {
    if (!config.sys.autoRebootEnabled) return;
    
    int currentHour = getHour();
    if (currentHour < 0) return; // Time not synchronized yet
    
    int currentMin = getMinute();
    int currentTime = currentHour * 100 + currentMin;
    
    if (millis() < 300000) return; // Guard: Uptime < 5 mins to prevent reboot loop
    
    if (currentTime == config.sys.autoRebootTime) {
        rebootPending = true;
    }
    
    if (rebootPending) {
        if (isWateringActive()) {
            static int lastLogMinute = -1;
            if (currentMin != lastLogMinute) {
                println("Auto-reboot deferred: watering is currently active");
                lastLogMinute = currentMin;
            }
            return;
        }
        
        if (isScheduleUpcoming(currentTime)) {
            static int lastLogMinute = -1;
            if (currentMin != lastLogMinute) {
                println("Auto-reboot deferred: a watering schedule is upcoming in the next minutes");
                lastLogMinute = currentMin;
            }
            return;
        }
        
        println("Performing scheduled daily auto-reboot to prevent memory fragmentation...");
        delay(500);
        ESP.restart();
    }
}

// MARK: Setup
void setup() {
    Serial.begin(115200);
    delay(500);
    println("\n=== Garden Sprinkler System v2.4.0 ===");

    // Mount filesystem
    if (!LittleFS.begin(true)) {
        println("LittleFS mount failed!");
    } else {
        println("LittleFS mounted");
    }

    // Load configuration
    loadConfig(configFilePath);
    printFormatted("Language: %s  Channels: %d  Sensors: %d\n", config.language.c_str(), config.channelCount, config.sensorCount);

    // Initialize hardware
    initChannelPins();
    initSensors();
    initFlowSensor();

    // Register ALL web server routes (portal + main app) before starting the server
    WiFiPortal::setupRoutes();
    setupWebServerRoutes();

    // Connect WiFi (blocks until connected or portal running)
    WiFiPortal::begin(config.network.apName.isEmpty() ? "GardenSprinkler-Setup" : config.network.apName.c_str(), nullptr, 15000);
    WiFi.setHostname(config.network.hostname.c_str());
    config.network.ssid = WiFi.SSID();

    // Ensure the web server is running (if WiFiPortal didn't start it yet)
    server.begin();

    // Rain sensor pin (if configured)
    if (config.automation.rainSensorPin >= 0) {
        pinMode(config.automation.rainSensorPin, INPUT);
        printFormatted("Rain sensor on GPIO %d\n", config.automation.rainSensorPin);
    }

    // Time sync with configurable timezone
    initTimezone();
    if (WiFi.status() == WL_CONNECTED) {
        int ntpRetries = 0;
        while (!syncTimeWithNTP() && ntpRetries < 5) {
            delay(2000);
            ntpRetries++;
        }
        if (ntpRetries >= 5) {
            println("NTP sync failed after 5 retries - continuing without time");
        }

        // MQTT (if enabled)
        MQTTClient::begin();

        // Initial weather data fetch
        getWeatherUpdateNow();
    } else {
        println("WiFi not connected (offline mode) - skipping NTP, MQTT and weather updates");
    }

    println("=== Setup complete ===");
    printFormatted("IP: %s  Hostname: %s\n", WiFi.localIP().toString().c_str(), config.network.hostname.c_str());
}

// MARK: Loop
void loop() {
    // WiFi portal maintenance (captive portal DNS + auto-reconnect)
    WiFiPortal::handleLoop();

    // Time
    updateLocaleTime();
    isTimeToSync(3, 0); // Re-sync NTP daily at 03:00

    // Pending reboot check
    checkReboot();

    // Auto reboot check
    checkAutoReboot();

    // Hardware button polling
    checkButtons();

    // Security: max runtime enforcement
    securityCheck();

    // Watering state machine
    processWateringState();

    // Timer & timetable evaluation
    timerLogic();
    timetableLogic();

    // Weather data (self-throttled, updates hourly)
    updateCalculatedRainDataWithDuration();

    // Sensor readings (self-throttled, reads every 60s)
    readAllSensors();

    // SHT sensor heater processing (countdown, pulses, automation)
    handleSensorHeaterLoop();

    // MQTT keep-alive and publish
    MQTTClient::loop();

    // Frost valve protection (self-throttled via sensor read interval)
    checkFrostValveProtection();

    // Apply relay/LED outputs based on channel states
    applyChannelOutputs();

    // Flow sensor measurement and leak watchdog
    handleFlowSensorLoop();

    // Debounced config save
    processPendingConfigSave();
}
