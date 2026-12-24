#ifndef WIFI_PORTAL_H
#define WIFI_PORTAL_H

#include <Arduino.h>

namespace WiFiPortal {

// Set up web server routes.
void setupRoutes();

// Try to connect with saved credentials, fall back to AP captive portal.
// Call once in setup(). Blocks until connected or portal is running.
void begin(const char* apName = "GardenSprinkler-Setup", const char* apPassword = nullptr,
           unsigned long timeoutMs = 15000);

// Call in loop() - handles captive portal DNS redirect while in AP mode.
void handleLoop();

// True once STA connection is established.
bool isConnected();

// Returns true while captive setup portal is actively awaiting WiFi configuration.
bool isPortalActive();

// Returns current SSID (empty if not connected).
String getSSID();

// Manually start the portal (e.g. from settings UI).
void startPortal();

// Set new credentials and attempt connection.
// Returns true if connected, false if failed.
bool setCredentials(const String& ssid, const String& password);

// Trigger an async WiFi scan. Results retrievable via getScanResultsJson().
void startScan();

// Returns JSON array of scanned networks: [{ssid, rssi, encryption}]
String getScanResultsJson();

}  // namespace WiFiPortal

#endif  // WIFI_PORTAL_H
