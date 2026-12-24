#include "mqtt_client.h"

#include <ArduinoJson.h>
#include <PubSubClient.h>
#include <WiFi.h>

#include "WebSerialUtils.h"
#include "channels.h"
#include "configuration.h"
#include "flow_sensor.h"
#include "sensors.h"
#include "watering.h"
#include "weather.h"

namespace MQTTClient {

// Internal state
static WiFiClient wifiClient;
static PubSubClient mqttClient(wifiClient);
static bool initialized                        = false;
static unsigned long lastReconnectMs           = 0;
static unsigned long reconnectIntervalMs       = 5000;
static unsigned long lastPublishMs             = 0;
static const unsigned long PUBLISH_INTERVAL_MS = 30000;  // 30s

// Topic builder
static String topic(const String& suffix) { return config.mqtt.topicPrefix + "/" + suffix; }

// MARK: Callback for incoming messages
static void onMessage(char* topicStr, byte* payload, unsigned int length) {
    String t = String(topicStr);
    String msg;
    for (unsigned int i = 0; i < length; i++) msg += (char)payload[i];

    printFormatted("MQTT received: %s = %s\n", topicStr, msg.c_str());

    // Handle channel commands: {prefix}/channel/{n}/set
    for (int i = 0; i < config.channelCount; i++) {
        String cmdTopic = topic("channel/" + String(i) + "/set");
        if (t == cmdTopic) {
            if (msg == "ON") {
                activateChannel(i, WateringOrigin::Mqtt);
            } else if (msg == "OFF") {
                deactivateChannel(i);
            }
            return;
        }
    }

    // Handle emergency
    if (t == topic("emergency")) {
        if (msg == "STOP") {
            handleEmergency();
        } else if (msg == "RELEASE") {
            releaseEmergency();
        }
    }
}

// MARK: Connect
static bool connectMQTT() {
    if (config.mqtt.server.isEmpty()) return false;

    mqttClient.setServer(config.mqtt.server.c_str(), config.mqtt.port);
    mqttClient.setCallback(onMessage);
    mqttClient.setBufferSize(1024);

    String clientId = "gartensprenger-" + String(WiFi.macAddress());
    String lwt      = topic("status");

    bool connected;
    if (config.mqtt.user.length() > 0) {
        connected =
            mqttClient.connect(clientId.c_str(), config.mqtt.user.c_str(),
                               config.mqtt.password.c_str(), lwt.c_str(), 0, true, "offline");
    } else {
        connected = mqttClient.connect(clientId.c_str(), lwt.c_str(), 0, true, "offline");
    }

    if (connected) {
        println("MQTT connected");

        // Subscribe to command topics
        for (int i = 0; i < config.channelCount; i++) {
            mqttClient.subscribe(topic("channel/" + String(i) + "/set").c_str());
        }
        mqttClient.subscribe(topic("emergency").c_str());

        publishAvailability(true);

        if (config.mqtt.homeAssistantDiscovery) {
            sendHomeAssistantDiscovery();
        }

        reconnectIntervalMs = 5000;  // Reset backoff
        return true;
    }

    printFormatted("MQTT connection failed, rc=%d\n", mqttClient.state());
    return false;
}

// Public API
void begin() {
    if (!config.mqtt.enabled) return;
    initialized = true;
    connectMQTT();
}

// MARK: loop
void loop() {
    if (!initialized || !config.mqtt.enabled) return;

    if (!mqttClient.connected()) {
        unsigned long now = millis();
        if (now - lastReconnectMs > reconnectIntervalMs) {
            lastReconnectMs = now;
            if (!connectMQTT()) {
                // Exponential backoff (max 5 min)
                reconnectIntervalMs = min(reconnectIntervalMs * 2, 300000UL);
            }
        }
        return;
    }

    mqttClient.loop();

    // Periodic publish
    unsigned long now = millis();
    if (now - lastPublishMs > PUBLISH_INTERVAL_MS) {
        lastPublishMs = now;
        publishAllStates();
        publishSensorData();
    }
}

void publishChannelState(int index) {
    if (!mqttClient.connected()) return;
    if (index < 0 || index >= config.channelCount) return;

    String t = topic("channel/" + String(index) + "/state");
    mqttClient.publish(t.c_str(), isChannelActive(index) ? "ON" : "OFF", true);
}

void publishAllStates() {
    for (int i = 0; i < config.channelCount; i++) {
        publishChannelState(i);
    }
}

void publishSensorData() {
    if (!mqttClient.connected()) return;

    for (int i = 0; i < config.sensorCount; i++) {
        if (!isSensorAvailable(i)) continue;
        SensorReading r = getSensorReading(i);
        if (!r.valid) continue;

        String prefix = topic("sensor/" + String(i) + "/");

        if (!isnan(r.temperature)) {
            mqttClient.publish((prefix + "temperature").c_str(), String(r.temperature, 1).c_str(),
                               true);
        }
        if (!isnan(r.humidity)) {
            mqttClient.publish((prefix + "humidity").c_str(), String(r.humidity, 1).c_str(), true);
        }
        if (!isnan(r.pressure)) {
            mqttClient.publish((prefix + "pressure").c_str(), String(r.pressure, 1).c_str(), true);
        }
        if (r.soilMoisture >= 0) {
            mqttClient.publish((prefix + "soil_moisture").c_str(), String(r.soilMoisture).c_str(),
                               true);
        }
    }

    // Weather data
    mqttClient.publish(topic("weather/rain_past").c_str(), String(calculatedRain, 1).c_str(), true);
    mqttClient.publish(topic("weather/rain_forecast").c_str(), String(rainForecast, 1).c_str(),
                       true);

    // Flow sensor
    if (config.flow.enabled) {
        mqttClient.publish(topic("flow/rate").c_str(), String(getFlowRate(), 2).c_str(), true);
        mqttClient.publish(topic("flow/today").c_str(), String(getTodayLiters(), 1).c_str(), true);
        mqttClient.publish(topic("flow/total").c_str(), String(getTotalLiters(), 1).c_str(), true);
        mqttClient.publish(topic("flow/session").c_str(), String(getSessionLiters(), 1).c_str(),
                           true);
        mqttClient.publish(topic("flow/leak_alert").c_str(), String(getLeakAlert()).c_str(), true);
    }
}

void publishAvailability(bool online) {
    if (!mqttClient.connected()) return;
    mqttClient.publish(topic("status").c_str(), online ? "online" : "offline", true);
}

// MARK: Home Assistant Auto-Discovery
void sendHomeAssistantDiscovery() {
    if (!mqttClient.connected()) return;

    String deviceId = "gartensprenger_" + String((uint32_t)ESP.getEfuseMac(), HEX);

    // Channel entities (switch)
    for (int i = 0; i < config.channelCount; i++) {
        String uniqueId       = deviceId + "_ch" + String(i);
        String discoveryTopic = "homeassistant/switch/" + uniqueId + "/config";

        JsonDocument doc;
        doc["name"]               = config.channels[i].name;
        doc["unique_id"]          = uniqueId;
        doc["command_topic"]      = topic("channel/" + String(i) + "/set");
        doc["state_topic"]        = topic("channel/" + String(i) + "/state");
        doc["availability_topic"] = topic("status");
        doc["payload_on"]         = "ON";
        doc["payload_off"]        = "OFF";
        doc["icon"] = (config.channels[i].type == ChannelType::Pump) ? "mdi:water-pump"
                                                                     : "mdi:sprinkler-variant";

        JsonObject device        = doc["device"].to<JsonObject>();
        device["identifiers"][0] = deviceId;
        device["name"]           = "Gartensprenger";
        device["manufacturer"]   = "DIY";
        device["model"]          = "ESP32-GardenSprinkler";
        device["sw_version"]     = config.VERSION;

        String payload;
        serializeJson(doc, payload);
        mqttClient.publish(discoveryTopic.c_str(), payload.c_str(), true);
    }

    // Sensor entities
    for (int i = 0; i < config.sensorCount; i++) {
        if (!isSensorAvailable(i)) continue;
        SensorReading r = getSensorReading(i);

        auto publishSensor = [&](const char* suffix, const char* name, const char* devClass,
                                 const char* unit, const char* icon) {
            String uniqueId       = deviceId + "_s" + String(i) + "_" + suffix;
            String discoveryTopic = "homeassistant/sensor/" + uniqueId + "/config";

            JsonDocument doc;
            doc["name"]               = String(config.sensors[i].name) + " " + name;
            doc["unique_id"]          = uniqueId;
            doc["state_topic"]        = topic("sensor/" + String(i) + "/" + suffix);
            doc["availability_topic"] = topic("status");
            if (devClass[0]) doc["device_class"] = devClass;
            if (unit[0]) doc["unit_of_measurement"] = unit;
            if (icon[0]) doc["icon"] = icon;

            JsonObject device        = doc["device"].to<JsonObject>();
            device["identifiers"][0] = deviceId;
            device["name"]           = "Gartensprenger";

            String payload;
            serializeJson(doc, payload);
            mqttClient.publish(discoveryTopic.c_str(), payload.c_str(), true);
        };

        if (!isnan(r.temperature)) {
            publishSensor("temperature", "Temperature", "temperature", "°C", "");
        }
        if (!isnan(r.humidity)) {
            publishSensor("humidity", "Humidity", "humidity", "%", "");
        }
        if (!isnan(r.pressure)) {
            publishSensor("pressure", "Pressure", "pressure", "hPa", "");
        }
        if (r.soilMoisture >= 0) {
            publishSensor("soil_moisture", "Soil Moisture", "moisture", "%", "mdi:water-percent");
        }
    }

    // Flow sensor discovery
    if (config.flow.enabled) {
        auto publishFlowEntity = [&](const char* suffix, const char* name, const char* devClass,
                                     const char* unit, const char* icon, const char* stateClass) {
            String uniqueId       = deviceId + "_flow_" + suffix;
            String discoveryTopic = "homeassistant/sensor/" + uniqueId + "/config";
            JsonDocument doc;
            doc["name"]               = "Water " + String(name);
            doc["unique_id"]          = uniqueId;
            doc["state_topic"]        = topic(String("flow/") + suffix);
            doc["availability_topic"] = topic("status");
            if (devClass[0]) doc["device_class"] = devClass;
            if (unit[0]) doc["unit_of_measurement"] = unit;
            if (icon[0]) doc["icon"] = icon;
            if (stateClass[0]) doc["state_class"] = stateClass;
            JsonObject device        = doc["device"].to<JsonObject>();
            device["identifiers"][0] = deviceId;
            device["name"]           = "Gartensprenger";
            String payload;
            serializeJson(doc, payload);
            mqttClient.publish(discoveryTopic.c_str(), payload.c_str(), true);
        };

        publishFlowEntity("rate", "Flow Rate", "volume_flow_rate", "L/min", "mdi:speedometer",
                          "measurement");
        publishFlowEntity("today", "Volume Today", "water", "L", "mdi:water", "total_increasing");
        publishFlowEntity("total", "Total Volume", "water", "L", "mdi:gauge", "total_increasing");
    }

    println("HA MQTT Auto-Discovery sent");
}

bool isConnected() { return mqttClient.connected(); }

void disconnect() {
    if (mqttClient.connected()) {
        publishAvailability(false);
        mqttClient.disconnect();
    }
    initialized = false;
}

}  // namespace MQTTClient
