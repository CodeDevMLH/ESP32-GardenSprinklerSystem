<p align="center">
  <img src="data/logo.svg" alt="ESP32 Smart Garden Irrigation System Logo" width="120px">
</p>

# ESP32 Smart Garden Irrigation System

[![Hardware](https://img.shields.io/badge/Hardware-ESP32-E7352C.svg?logo=espressif&logoColor=white)](https://www.espressif.com/)
[![PlatformIO](https://img.shields.io/badge/PlatformIO-ready-blue.svg?logo=platformio&logoColor=white)](https://platformio.org/)
[![Framework](https://img.shields.io/badge/Framework-Arduino-orange.svg?logo=arduino&logoColor=white)](https://www.arduino.cc/)
[![Version](https://img.shields.io/badge/Version-v2.4.0-007EC6.svg)]()
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-Auto--Discovery-41BDF5.svg?logo=home-assistant&logoColor=white)](https://www.home-assistant.io/)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)

A smart, responsive, and fully automated garden sprinkler and irrigation controller built on the ESP32 platform. This system controls multiple irrigation zones (valves) and an optional (main) pump(s), automating schedules based on local sensors, sunset times, and high-resolution weather forecasts.

- [ESP32 Smart Garden Irrigation System](#esp32-smart-garden-irrigation-system)
  - [Web Interface Preview](#web-interface-preview)
  - [Features](#features)
    - [Modern Web Dashboard](#modern-web-dashboard)
    - [Multi-Channel \& Pump Control](#multi-channel--pump-control)
    - [Flow Sensor \& Leak / Dry-Run Protection](#flow-sensor--leak--dry-run-protection)
    - [Scheduler](#scheduler)
    - [Weather Automation](#weather-automation)
    - [Safety \& Environmental Protections](#safety--environmental-protections)
    - [Smart Home Integration](#smart-home-integration)
  - [System Configuration \& Limits](#system-configuration--limits)
  - [Hardware Specification](#hardware-specification)
    - [Main Components \& Connections](#main-components--connections)
  - [Wiring Diagram](#wiring-diagram)
  - [Sample Setup](#sample-setup)
    - [1. Pump Chamber \& Relay Box](#1-pump-chamber--relay-box)
    - [2. Controller \& Manual Switch Box](#2-controller--manual-switch-box)
    - [3. Outdoor SHT Sensor \& 3D-Printed Mount](#3-outdoor-sht-sensor--3d-printed-mount)
  - [Safety Warning \& Disclaimer](#safety-warning--disclaimer)
  - [Installation \& Build Guide](#installation--build-guide)
    - [1. Project Directory Structure](#1-project-directory-structure)
    - [2. Compiling the Code \& Filesystem](#2-compiling-the-code--filesystem)
    - [3. Initial Configuration](#3-initial-configuration)
  - [Supported Integrations](#supported-integrations)
    - [Weather Providers](#weather-providers)
    - [Supported Sensors](#supported-sensors)
    - [Smart Home / MQTT](#smart-home--mqtt)
  - [Contributing](#contributing)
  - [AI Transparency](#ai-transparency)
  - [Credits](#credits)
  - [License](#license)


---

## Web Interface Preview

| **Dashboard (Dark Mode)** | **Dashboard (Light Mode)** |
|:---:|:---:|
| ![Dashboard](img/Dashboard.png) | ![Light Mode Dashboard](img/light_mode_dashboard.png) |


<details>
  <summary>Click for more previews</summary>

| **Manual Timer** | **Weekly Schedule** |
|:---:|:---:|
| ![Timer Page](img/timer.png) | ![Schedule Page](img/schedule.png) |

| **History Log** | **Web Serial Debugger** |
|:---:|:---:|
| ![History Page](img/history.png) | ![Web Serial](img/web_serial.png) |

| **System & Setup** | **OTA Firmware Update** |
|:---:|:---:|
| ![System Page](img/system.png) | ![OTA Update](img/OTA-Update.png) |

| **Active Watering** | **Dashboard with weather card** |
|:---:|:---:|
| ![Active Dashboard](img/dashboard_active.png) | ![Mobile View](img/dashboard_weather.png) |

| | **Mobile Layout** |
|:---:|:---:|
| | [<img src="img/dashboard_mobile_long.jpg" width="280" alt="Mobile Dashboard"/>](img/dashboard_mobile_long.jpg) |
</details>

---

## Features

### Modern Web Dashboard
*   **Modular Dashboard & Dark Mode**: Card design with automatic or manual Light/Dark mode switcher. Shows active watering, schedules, weather, flow sensor data, and sensor readings.
*   **Multi-Lingual Support (12 Languages)**: Comprehensive dynamic translation across the dashboard and the initial WiFi setup portal. Supported languages: **German (DE)**, **English (EN)**, **French (FR)**, **Spanish (ES)**, **Italian (IT)**, **Dutch (NL)**, **Danish (DA)**, **Polish (PL)**, **Portuguese (PT)**, **Swedish (SV)**, **Norwegian (NO)**, and **Czech (CS)**. Language selection is automatically persisted directly into `config.json`. Translated with the help of AI.
*   **Responsive Layout**: Fully adaptive UI built for mobile, tablet, and desktop screens with real-time status updates.
*   **WebSerial Terminal**: Real-time diagnostic logs directly in the browser for hassle-free debugging.
*   **Persistent Offline AP Mode**: Bypasses Wi-Fi connection attempts and wizard loops, hosting the full control dashboard directly over local SoftAP (default: `192.168.4.1`) for off-grid operations. Automatically deactivates once a Wi-Fi connection is established.

### Multi-Channel & Pump Control
*   **Up to 9 Independent Zones**: Custom names, safety run times, and individual relays/physical buttons.
*   **Synchronous / Parallel Watering**: Choose between **Sequential mode** (channels run one after another with inter-zone delays to conserve water pressure) and **Synchronous / Parallel mode** (all active channels open simultaneously and shut down individually when their respective target duration finishes).
*   **Trigger Source Tracking**: Every manual run is logged with its source (**Web UI**, **hardware button**, **MQTT**, Timer or Timetable) and shown as a colored badge in the history and on the dashboard. Useful to find out who or what switched a zone.
*   **Smart Pump Association**: Automatically powers on/off a main pump when any associated valve is active, with customizable **pump lead-in** and **lag-out** timers.
*   **Configurable Auto-Start**: Choose whether the pump starts automatically when a valve is manually activated.
*   **Inter-zone Delays**: Configurable pause times between valve transitions to protect piping from water-hammer effects.
*   **Pump Stop Safety**: Optional automatic shutoff of all valves when their associated pump is manually stopped.
*   **Global Status LED**: Configurable global status indicator LED (default GPIO 2 internal LED, disableable) mirroring key states: rapid strobe for OTA, medium blink for AP Mode, slow blink for WiFi Connecting, solid ON during active watering, and a double-pulse heartbeat every 5 seconds while idle.
*   **Safety Overrides & Button Lock**:
	*   *Emergency Reset*: When emergency stop is active (connected LEDs blinking rapidly), pressing and holding any physical channel button for **3 seconds** will reset/release the emergency stop.
	*   *Button Lock*: A configuration setting to completely lock manual toggling via the physical buttons to prevent accidental activation.
*   **Visual LED Blink Signaling**: Status LEDs blink or flash to indicate system states:
	*   *Emergency Stop*: Fast synchronous blinking (150ms) on all LEDs.
	*   *AP Mode / Offline Mode*: Alternating odd/even chase blinking (500ms).
	*   *WiFi Connecting*: Slow synchronous blinking (500ms).
	*   *OTA Update*: Ultra-rapid strobe blinking (50ms) to indicate critical update progress.
	*   *Normal Operation*: Steady HIGH for manual run, breathing/slow blink (500ms) for automated schedules.

### Flow Sensor & Leak / Dry-Run Protection
*   **Hardware Interrupt Pulse Counting**: Integrates Hall-effect pulse flow sensors (e.g. YF-S201, FS300A, or industrial water meters) with configurable pulses-per-liter calibration and minimum flow rate thresholds. (not tested yet with hardware)
*   **Live Metrics & Tracking**: Real-time flow rate ($L/\text{min}$), daily consumption ($L$, with automatic midnight reset), and current watering session volume ($L$) displayed directly on the dashboard card.
*   **Dual Watchdog Protection**:
	*   *Unintended Flow / Pipe Burst Detection*: Automatically triggers system-wide Emergency Stop if flow is detected while no valve or pump is active for longer than the configurable timeout (e.g. broken pipe or sticking valve).
	*   *Pump Dry-Run Protection*: Automatically shuts down the system if a pump is running without registered flow for longer than the timeout period (protects submersible or suction pumps from running dry and overheating).
*   **Telemetry & Reset**: Live MQTT streaming of flow telemetry and Home Assistant entity auto-discovery, plus web interface buttons for resetting daily or total volume counters.

### Scheduler
*   **Independent Programs**: Up to 12 customizable schedules with active day selection and unique zone durations.
*   **Seasonal Adjustment**: Multiplies active durations globally (10% to 250%) to adapt to changing seasons without rewriting individual schedules via slider on dashboard.

### Weather Automation
*   **Open-Meteo Integration**: The system uses the free and open **Open-Meteo API** exclusively (no API keys, user accounts, or paid subscriptions required).
*   **Advanced High-Resolution Models**: Select forecast models via Open-Meteo, including:
	*   *ECMWF AIFS (Global)*
	*   *DWD ICON-D2 (Europe/Germany)*
	*   *Météo-France ARPEGE (Europe/France)*
	*   *KNMI Harmonie (Netherlands/North Sea)*
	*   *NOAA HRRR (North America)*
*   **Precipitation Calculations**: Calculates rain accumulated in the past $X$ hours and forecasts expected rain for the next $Y$ hours to skip schedules automatically if precipitation limits are met.
*   **Option to show Open-Meteo Data**: Shows temperature, humidity, wind speed, simulated soil moisture and soil temperature by depth (0–7cm, 7–28cm, 28–100cm) rain probability, sunset time and the current weather as icon directly on the dashboard.
*   **Robust Network Fault-Tolerance**: If an API request fails, the system displays cached data with a warning flag and **retries every 5 minutes** until it recovers, returning to its hourly update cycle.

### Safety & Environmental Protections
*   **Config-Diff & Safe Import Validation**: Uploaded configuration backups are inspected client-side before applying. A visual diff table displays all changed parameters, and safety checks warn against forbidden GPIO usage (SPI Flash GPIO 6-11), input-only pins used as outputs (GPIO 34-39), or duplicate pin allocations. The backend validates JSON schema integrity atomically in temporary storage before writing to persistent storage.
*   **Sensor Smoothing & 10-Sample ADC Oversampling**: Analog soil moisture readings utilize multi-sample oversampling with Exponential Moving Average (EMA) filtering to eliminate electromagnetic relay noise and fluctuations.
*   **Visual GPIO Pinout Map**: Pin mapping interface querying device occupied/configured pins and displaying an assignment plan for ESP32-WROOM modules.
*   **Configurable Log Limit**: Set the maximum number of recent logs to show and keep (from 10 to 60 entries) to suit your storage and debugging needs.
*   **Frost Protection**: Skips scheduled watering if current temperatures drop below a threshold (e.g., 3.0°C) and can trigger a freeze-protection program that cracks open valves to prevent burst pipes.
*   **Watering Restriction Constraints**: Avoids watering during the hottest hours of the day (e.g., between 11:00 and 17:00) when evaporation is highest (and e.g. not allowed by law watering the garden).
*   **SHT3x / SHT4x De-Condensation Heater**: Drive off condensation on outdoor SHT sensors manually (button on the sensor card) or automatically by schedule and/or humidity threshold.
*   **Soil Moisture Monitoring**: Integrates soil moisture sensors to skip cycles if the ground is already wet.
*   **Physical Rain Sensor**: Instantly interrupts watering cycles via a digital rain sensor.
*   **OTA (Over-the-Air) Updates**: Easily update firmware or filesystem binary directly through the web interface.

### Smart Home Integration
*   **MQTT Client**: Easily connects to your broker. See the detailed [MQTT Integration Guide](mqtt_readme.md) for all supported command/state topics, payloads, and settings.
*   **Home Assistant Auto-Discovery**: Instantly populates Home Assistant with switch, sensor, flow meter, and configuration entities.

---

## System Configuration & Limits

The system has the following built-in scaling dimensions, optimized for ESP32 memory safety:

| Setting / Resource | Configured Limit | Description |
| :--- | :--- | :--- |
| **Irrigation Zones (Channels)** | 9 | Custom valves + main pump allocations |
| **Timetable Schedules** | 12 | Weekly scheduling slots with unique starts & durations |
| **Connected Sensors** | 6 | Shared bus inputs (Temp/Humidity, Soil, Rain) |
| **History Log Entries** | 10 to 60 (Configurable) | Dynamic ring-buffer size for watering logs in RAM |

> [!TIP]
> For a complete in-depth reference of all C++ structs, enums, runtime states, and JSON schema mappings, please refer to the **[Type Definitions & Data Model Guide (types.md)](types.md)**.

---

## Hardware Specification

The system is designed around a custom PCB. The complete Eagle schematics, board layouts, and Gerber files for manufacturing are located in the `/hardware` folder. This PCB is optimized for ESP32 WROOM-32 dev modules with 38 pins (small or wide ones) and includes headers for 4 relay outputs (1 pump, 3 valves), 8 sensor inputs (+ I²C Sensors), and 4 manual push buttons with LEDs.

### Main Components & Connections
*   **Microcontroller**: ESP32 Development Module (WROOM-32) 38 pin.
*   **Relay Outputs**: Active-HIGH outputs driving optoisolated relays (recommended for switching standard 24V AC irrigation valves or a 230V AC water pump).
*   **Sensor Inputs**:
    *   **I2C Bus**: Dedicated lines for digital temperature/humidity/pressure sensors (**SHT3x**, **SHT4x**, **BME280**).
    *   **Analog/Digital Inputs**: Supported for capacitive/analog soil moisture sensors and **DS18B20** one-wire temperature sensors.
    *   **Digital Input**: Interrupt-enabled pin for physical rain sensors.
*   **Manual Overrides**: Physical push buttons connected to input pins for manual zone toggling, with status feedback LEDs (see blink signaling patterns above).
*   My hardware is split into three main parts: the ESP32 control box with this custom PCB, the relay/power box, and the push button box. Have a look at the pictures below.

<!-- [<img src="img/pcb.png" width="280" alt="Mobile Dashboard"/>](pcb.png) -->

<table width="100%">
  <colgroup>
    <col width="50%">
    <col width="50%">
  </colgroup>
  <tr>
    <th width="50%" align="center"><b>PCB Render (Top)</b></th>
    <th width="50%" align="center"><b>PCB Render (Back)</b></th>
  </tr>
  <tr>
    <td align="center"><img src="img/GBS_top.png" alt="PCB Render (Top)"></td>
    <td align="center"><img src="img/GBS_back.png" alt="PCB Render (Back)"></td>
  </tr>
  <tr>
    <th align="center"><b>Soldered Custom PCB</b></th>
    <th align="center"></th>
  </tr>
  <tr>
    <td align="center"><img src="img/soldered.jpg" alt="Soldered Custom PCB"></td>
    <td></td>
  </tr>
</table>

---

## Wiring Diagram

Below is the wiring schematic for connecting the above hardware (ESP32, optoisolated relays, manual buttons, status LEDs, and sensors).

> [!WARNING]
> NEVER use the same relay board for low voltage (e.g., 12V/24V valves) and high voltage (e.g., 230V pump)! Always use a separate relay board for mains voltage pumps to ensure electrical isolation. Electrical safety is paramount. If you are unsure, consult a licensed electrician.

![Fritzing Wiring Diagram](img/Schematic_SHT.png)

---

## Sample Setup

My installation of the system is divided into modular enclosures for electrical safety, easy maintenance, and weatherproofing:

### 1. Pump Chamber & Relay Box
The pump housing contains the high-voltage switching and power supply infrastructure, separated from the low-voltage ESP32 controller:
* **Relay & Power Box** (`relays_box.jpg`): Houses the relays, a **5V DC** power supply for the ESP32 and the relays, and a **24V AC** transformer for the valves.
* **Switched Pump Outlet**: The pump relay switches a dedicated mains socket into which the water pump is plugged.
* **Pump Chamber** (`pump_box.jpg`): Weatherproof outdoor box housing the water manifold, valves, and the relay unit.

<table width="100%">
  <colgroup>
    <col width="50%">
    <col width="50%">
  </colgroup>
  <tr>
    <th width="50%" align="center"><b>Pump Chamber</b></th>
    <th width="50%" align="center"><b>Relay & Power Supply Box</b></th>
  </tr>
  <tr>
    <td align="center"><img src="img/pump_box.jpg" alt="Pump Chamber"></td>
    <td align="center"><img src="img/relays_box.jpg" alt="Relay & Power Supply Box"></td>
  </tr>
</table>

### 2. Controller & Manual Switch Box
* **Control Box** (`control_box.png`): Enclosure housing the ESP32 dev board and custom PCB, isolated from high-voltage components.
* **Switch Box** (`switch_box.jpg`): Accessible operator panel with physical push buttons and status feedback LEDs.

<table width="100%">
  <colgroup>
    <col width="50%">
    <col width="50%">
  </colgroup>
  <tr>
    <th width="50%" align="center"><b>ESP32 Controller Box</b></th>
    <th width="50%" align="center"><b>Manual Switch Box</b></th>
  </tr>
  <tr>
    <td align="center"><img src="img/control_box.png" alt="ESP32 Controller Box"></td>
    <td align="center"><img src="img/switch_box.jpg" alt="Manual Switch Box"></td>
  </tr>
</table>

### 3. Outdoor SHT Sensor & 3D-Printed Mount
* **Outdoor Environmental Sensor** (`mounted.jpg`): SHT temperature and humidity sensor mounted outdoors for local microclimate.
* **Custom 3D-Printed Sensor Bracket**: The 3D model is freely available on Thingiverse: **[3D-Printed SHT Sensor Mount on Thingiverse (Thing: 7416847)](https://www.thingiverse.com/thing:7416847)**.

<table width="100%">
  <colgroup>
    <col width="50%">
    <col width="50%">
  </colgroup>
  <tr>
    <th width="50%" align="center"><b>Mounted SHT Sensor with 3D-Printed Bracket</b></th>
    <th width="50%" align="center"></th>
  </tr>
  <tr>
    <td align="center"><img src="img/mounted.jpg" alt="Mounted SHT Sensor"></td>
    <td></td>
  </tr>
</table>



---

## Safety Warning & Disclaimer

> [!CAUTION]
> ### IMPORTANT LEGAL WARNING & ELECTRICAL SAFETY DISCLAIMER
> **Working with mains voltage (230V AC) is extremely dangerous and, in most countries, must only be performed by a licensed, certified electrician!**
> 
> * **No DIY Wiring for High Voltage:** Wiring 230V pumps, power supplies, or relays without professional certification is illegal in many jurisdictions, poses an extreme shock and electrocution hazard, and carries a significant risk of fire. Incorrect wiring voids home insurance coverage.
> * **Disclaimer of Liability:** The author and contributors of this project assume no responsibility or liability for any direct or indirect damages, injuries, fires, or legal consequences resulting from building, modifying, or operating this system. Use this project entirely at your own risk ("AS IS", without warranties of any kind).
> * **Prefer Low Voltage:** It is highly recommended to use safe low-voltage components (e.g., 24V AC) for all valves and ensure that any high-voltage mains pumps are controlled via professionally installed, isolated, and certified electrical equipment.

---

## Installation & Build Guide

This project is configured and built using **PlatformIO** (VS Code extension recommended).

### 1. Project Directory Structure
```
├── data/                  # Static web server files (HTML, CSS, JS, Config Template)
├── src/                   # C++ firmware source files
├── hardware/              # Eagle schematics, board layouts and Gerber files
├── img/                   # Images used in this documentation
├── gzip_assets.py         # Build script: compresses the web files before building the filesystem
├── merge_firmware.py      # Build script: creates project.bin (single image for flashing at 0x0)
├── platformio.ini         # PlatformIO configuration & library dependencies
├── readme.md              # Project documentation
├── mqtt_readme.md         # MQTT & Home Assistant integration guide
└── types.md               # Type definitions & data model reference
```

### 2. Compiling the Code & Filesystem
Use the precompiled binary files from the [releases](https://github.com/CodeDevMLH/ESP32-GardenSprinklerSystem/releases) if you prefer not to compile from source.

| File | Use it for |
| :--- | :--- |
| `project.bin` | First-time install on a blank ESP32 (bootloader + partitions + firmware + web interface in one image) |
| `firmware.bin` | OTA update of the firmware via the web interface (`/update`) |
| `littlefs.bin` | OTA update of the web interface (filesystem) |

Flash `project.bin` at offset `0x0` with the `esptool.py` command-line utility:
```bash
esptool.py --chip esp32 write_flash 0x0 project.bin
```
> [!NOTE]
> This erases your settings. For updates of an already running device, use the OTA update instead and download a config backup first (**System → Download Config**).

Or if you want to build the firmware yourself, ensure PlatformIO is installed and run the following terminal commands:

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/CodeDevMLH/ESP32-GardenSprinklerSystem.git
    cd ESP32-GardenSprinklerSystem
    ```
2.  **Build the Filesystem Image (LittleFS)**:
    This packages the web files (HTML/CSS/JS) located in the `/data` directory:
    ```bash
    pio run -t buildfs
    ```
3.  **Upload the Filesystem to the ESP32**:
    ```bash
    pio run -t uploadfs
    ```
4.  **Build and Flash the Firmware**:
    ```bash
    pio run -t upload
    ```


### 3. Initial Configuration
1.  Upon the first boot (or if WiFi connection fails), the ESP32 starts a setup AP named **`GardenSprinkler-Setup`**.
2.  Connect to this network with your phone or PC (Default AP password: `Garden123!`).
3.  Open `http://192.168.4.1` in your browser.
4.  Configure your WiFi credentials.
5.  Save the configuration; the ESP32 will reboot and connect to your home network.

---

## Supported Integrations

### Weather Providers
The system has migrated to use the free **Open-Meteo API** exclusively, removing OpenWeatherMap and WeatherAPI to eliminate dependency on personal API keys and avoid request limits.

### Supported Sensors
*   **Temperature / Humidity**: DHT11, DHT22, SHT3x (SHT30, SHT31, SHT35), SHT4x (SHT40, SHT41, SHT45), BME280 (I2C)
*   **Soil/Water/Pipe Temperature**: DS18B20 (OneWire)
*   **Soil Moisture**: Capacitive or Analog Resistive (with 10-sample ADC oversampling & EMA smoothing)
*   **Rain Detection**: Digital rain-switches
*   **Flow Meters / Water Counters**: Hall-effect pulse sensors (YF-S201, FS300A, dry-contact pulse meters)

### Smart Home / MQTT
*   **Protocol**: MQTT v3.1.1 compliant.
*   **Home Assistant**: Native Auto-Discovery for effortless integration.
*   **Documentation**: Detailed list of command topics, telemetry topics, and config payloads can be found in the [MQTT Integration Guide](mqtt_readme.md).

---

## Contributing
Contributions are welcome! Feel free to open issues, submit pull requests, or translate/improve the user interface into additional languages.

## AI Transparency
AI tools were used to assist in the development of this project:
* **Code & Firmware**: Code completion and refactoring.
* **Web Interface & Assets**: UI dashboard design, translations and project logo creation.
* **Documentation**: Proofreading and technical documentation.


## Credits
Weather icons and graphics are sourced from https://meteocons.com

Icons used in the web interface: Material Design Icons, Material Desgin Light, Material Symbols, Material Symbols Light, Google Material Icons.


## License
This project is licensed under the GPLv3 License - see the [LICENSE](LICENSE) file for details.
