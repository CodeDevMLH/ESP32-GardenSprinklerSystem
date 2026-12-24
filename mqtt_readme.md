# MQTT Integration Guide

This guide describes the MQTT API of the **ESP32 Smart Garden Irrigation System**. The system includes a built-in MQTT client that allows you to monitor and control valves, pumps, emergency stops, and sensors from home automation platforms like Home Assistant, Node-RED, or OpenHAB.

---

## Table of Contents
- [MQTT Integration Guide](#-mqtt-integration-guide)
  - [Table of Contents](#-table-of-contents)
  - [MQTT Configuration](#️-mqtt-configuration)
  - [Connection Status (LWT)](#-connection-status-lwt)
  - [Subscribed Command Topics (Inbound)](#-subscribed-command-topics-inbound)
    - [1. Toggle Channel (Valves / Pump)](#1-toggle-channel-valves--pump)
    - [2. Emergency Stop](#2-emergency-stop)
  - [Published State Topics (Outbound)](#-published-state-topics-outbound)
    - [1. Channel States](#1-channel-states)
    - [2. Sensor Readings](#2-sensor-readings)
    - [3. Weather API Statistics](#3-weather-api-statistics)
    - [4. Flow Sensor](#4-flow-sensor)
  - [Home Assistant Auto-Discovery](#-home-assistant-auto-discovery)
    - [1. Switches (Valves \& Pumps)](#1-switches-valves--pumps)
    - [2. Sensors](#2-sensors)
    - [3. Flow Sensor Entities](#3-flow-sensor-entities)
  - [Integration Examples](#-integration-examples)
    - [1. Manual MQTT commands via CLI (Mosquitto)](#1-manual-mqtt-commands-via-cli-mosquitto)
    - [2. Home Assistant Manual Configuration (YAML fallback)](#2-home-assistant-manual-configuration-yaml-fallback)

---

## MQTT Configuration

MQTT is configured via the web interface or directly in the `data/config.json` file. The following settings are available:

| Config Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `mqtt.enabled` | Boolean | `false` | Enable or disable the MQTT client. |
| `mqtt.server` | String | `""` | Hostname or IP address of the MQTT broker. |
| `mqtt.port` | Integer | `1883` | Port of the MQTT broker. |
| `mqtt.user` | String | `""` | Username for authentication (optional). |
| `mqtt.password` | String | `""` | Password for authentication (optional). |
| `mqtt.topicPrefix` | String | `"garden/sprinkler"` | Base topic prefix for all messages. |
| `mqtt.homeAssistantDiscovery` | Boolean | `true` | Enable MQTT Discovery for Home Assistant. |

---

## Connection Status (LWT)

The system uses a **Last Will and Testament (LWT)** message to publish its online/offline availability.

* **Topic**: `{topicPrefix}/status`
* **Retained**: `true`
* **Payloads**:
  * `"online"`: Published immediately after the ESP32 successfully connects to the broker.
  * `"offline"`: Published by the broker if the ESP32 loses its connection (LWT) or when the ESP32 shuts down cleanly.

---

## Subscribed Command Topics (Inbound)

These topics are subscribed to by the ESP32 to receive commands from your smart home.

### 1. Toggle Channel (Valves / Pump)
* **Topic**: `{topicPrefix}/channel/{index}/set`
  * `{index}`: The 0-based index of the channel (from `0` to `channelCount - 1`).
* **Payloads**:
  * `"ON"`: Activates the valve or pump.
  * `"OFF"`: Deactivates the valve or pump.
* **QoS**: `0`
* **History log**: Channels switched via MQTT are logged with the source **MQTT** (if they run for 30 seconds or longer).

### 2. Emergency Stop
* **Topic**: `{topicPrefix}/emergency`
* **Payloads**:
  * `"STOP"`: Immediately shuts down all active channels (valves and pumps) and triggers the emergency stop mode. While active, the physical buttons and schedules are ignored, and all status LEDs blink rapidly (150ms).
  * `"RELEASE"`: Clears the emergency stop mode, allowing normal manual and scheduled operations to resume.

---

## Published State Topics (Outbound)

The ESP32 publishes status updates and telemetry to these topics. State and sensor topics are published with the **Retain** flag set to `true`.

### 1. Channel States
* **Topic**: `{topicPrefix}/channel/{index}/state`
  * `{index}`: The 0-based index of the channel.
* **Payloads**:
  * `"ON"`: Channel is currently active (relay closed).
  * `"OFF"`: Channel is inactive (relay open).
* **Publish Trigger**: Published immediately when a channel changes state, and periodically refreshed every **30 seconds**.

### 2. Sensor Readings
Telemetry from connected sensors is published every **30 seconds** (only if the corresponding sensor is enabled, connected, and returning valid data):

| Topic Suffix | Description | Example Payload | Unit |
| :--- | :--- | :--- | :--- |
| `{topicPrefix}/sensor/{index}/temperature` | Ambient or water temperature | `"23.5"` | °C |
| `{topicPrefix}/sensor/{index}/humidity` | Relative ambient humidity | `"58.2"` | % |
| `{topicPrefix}/sensor/{index}/pressure` | Atmospheric air pressure | `"1013.2"` | hPa |
| `{topicPrefix}/sensor/{index}/soil_moisture` | Calibrated soil moisture level | `"45"` | % |

### 3. Weather API Statistics
If a weather provider is configured and active, current and forecast statistics are published every **30 seconds**:

* **Topic**: `{topicPrefix}/weather/rain_past`
  * **Description**: Accumulated rainfall measured in the past $X$ hours.
  * **Example Payload**: `"3.4"` (in mm / L/m²)
* **Topic**: `{topicPrefix}/weather/rain_forecast`
  * **Description**: Expected rainfall forecast for the next $Y$ hours.
  * **Example Payload**: `"1.5"` (in mm / L/m²)

### 4. Flow Sensor
If the flow sensor is enabled (`flow.enabled`), these topics are published every **30 seconds** (retained):

| Topic | Description | Example Payload | Unit |
| :--- | :--- | :--- | :--- |
| `{topicPrefix}/flow/rate` | Current flow rate | `"7.25"` | L/min |
| `{topicPrefix}/flow/today` | Volume consumed today (reset at midnight) | `"142.5"` | L |
| `{topicPrefix}/flow/total` | Total volume since last reset | `"8231.0"` | L |
| `{topicPrefix}/flow/session` | Volume of the current watering session | `"12.4"` | L |
| `{topicPrefix}/flow/leak_alert` | Leak status code: `0` = OK, `1` = unintended flow (leak / pipe burst), `2` = dry run | `"0"` | – |

---

## Home Assistant Auto-Discovery

If `mqtt.homeAssistantDiscovery` is set to `true`, the ESP32 automatically registers all active channels and sensors with Home Assistant. You don't need any manual YAML configuration.

* **Discovery Prefix**: `homeassistant/`
* **Device Name**: `Gartensprenger`
* **Unique Device ID**: `gartensprenger_{efuse_mac_hex}` (based on the ESP32's unique MAC address)

### 1. Switches (Valves & Pumps)
Each channel is registered as a Home Assistant `switch` component:
* **Config Topic**: `homeassistant/switch/{device_id}_ch{index}/config`
* **Icon Selection**:
  * Pumps: `mdi:water-pump`
  * Valves: `mdi:sprinkler-variant`
* **Example Payload**:
  ```json
  {
    "name": "Rasen Vorne",
    "unique_id": "gartensprenger_240ac407b3b0_ch1",
    "command_topic": "garden/sprinkler/channel/1/set",
    "state_topic": "garden/sprinkler/channel/1/state",
    "availability_topic": "garden/sprinkler/status",
    "payload_on": "ON",
    "payload_off": "OFF",
    "icon": "mdi:sprinkler-variant",
    "device": {
      "identifiers": ["gartensprenger_240ac407b3b0"],
      "name": "Gartensprenger",
      "manufacturer": "DIY",
      "model": "ESP32-GardenSprinkler",
      "sw_version": "2.4.0"
    }
  }
  ```

### 2. Sensors
Connected sensors are registered as Home Assistant `sensor` components:
* **Config Topic**: `homeassistant/sensor/{device_id}_s{sensor_index}_{type}/config`
* **Supported Types & Classes**:
  * **Temperature**: Device class `temperature`, Unit `°C`
  * **Humidity**: Device class `humidity`, Unit `%`
  * **Pressure**: Device class `pressure`, Unit `hPa`
  * **Soil Moisture**: Device class `moisture`, Unit `%`, Icon `mdi:water-percent`

### 3. Flow Sensor Entities
If the flow sensor is enabled, three additional `sensor` entities are registered (`homeassistant/sensor/{device_id}_flow_{rate|today|total}/config`):
* **Water Flow Rate**: Device class `volume_flow_rate`, Unit `L/min`, state class `measurement`
* **Water Volume Today**: Device class `water`, Unit `L`, state class `total_increasing`
* **Water Total Volume**: Device class `water`, Unit `L`, state class `total_increasing`

> [!NOTE]
> `flow/session` and `flow/leak_alert` are published but not auto-discovered. Add them manually as MQTT sensors if needed.

---

## Integration Examples

### 1. Manual MQTT commands via CLI (Mosquitto)
To manually open Valve index 1 (using default topic prefix):
```bash
mosquitto_pub -h broker-ip -t "garden/sprinkler/channel/1/set" -m "ON"
```

To trigger the emergency stop:
```bash
mosquitto_pub -h broker-ip -t "garden/sprinkler/emergency" -m "STOP"
```

### 2. Home Assistant Manual Configuration (YAML fallback)
If you do not use auto-discovery, you can configure the entities manually in your `configuration.yaml`:

```yaml
mqtt:
  switch:
    - name: "Garden Zone 1"
      state_topic: "garden/sprinkler/channel/1/state"
      command_topic: "garden/sprinkler/channel/1/set"
      payload_on: "ON"
      payload_off: "OFF"
      state_on: "ON"
      state_off: "OFF"
      availability_topic: "garden/sprinkler/status"
      payload_available: "online"
      payload_not_available: "offline"
      icon: "mdi:sprinkler-variant"

  sensor:
    - name: "Garden Temperature"
      state_topic: "garden/sprinkler/sensor/0/temperature"
      unit_of_measurement: "°C"
      device_class: "temperature"
      availability_topic: "garden/sprinkler/status"
```
