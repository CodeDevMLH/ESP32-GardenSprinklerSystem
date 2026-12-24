#ifndef MQTT_CLIENT_H
#define MQTT_CLIENT_H

#include <Arduino.h>

namespace MQTTClient {

void begin();                           // Connect if enabled in config
void loop();                            // Handle reconnect + keep-alive
void publishChannelState(int index);    // Publish single channel state
void publishAllStates();                // Publish all channel states
void publishSensorData();               // Publish all sensor readings
void publishAvailability(bool online);  // Publish availability
void sendHomeAssistantDiscovery();      // HA MQTT auto-discovery
bool isConnected();
void disconnect();

}  // namespace MQTTClient

#endif  // MQTT_CLIENT_H
