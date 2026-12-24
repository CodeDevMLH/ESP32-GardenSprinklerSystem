#include "wifi_portal.h"

#include <ArduinoJson.h>
#include <DNSServer.h>
#include <ESPAsyncWebServer.h>
#include <WiFi.h>
#include <esp_wifi.h>

#include "WebSerialUtils.h"
#include "channels.h"
#include "configuration.h"
#include "webserver.h"

namespace WiFiPortal {

// State
static DNSServer* dnsServer      = nullptr;
static bool portalActive         = false;
static bool connected            = false;
static const char* currentApName = "GardenSprinkler-Setup";

// MARK: JSON string escape helper
static String escapeJsonString(const String& input) {
    String out;
    out.reserve(input.length() + 4);
    for (unsigned int i = 0; i < input.length(); i++) {
        char c = input.charAt(i);
        switch (c) {
            case '"':
                out += "\\\"";
                break;
            case '\\':
                out += "\\\\";
                break;
            case '\n':
                out += "\\n";
                break;
            case '\r':
                out += "\\r";
                break;
            case '\t':
                out += "\\t";
                break;
            default:
                out += c;
                break;
        }
    }
    return out;
}

static String getSavedSSID() {
    wifi_config_t conf;
    if (esp_wifi_get_config(WIFI_IF_STA, &conf) == ESP_OK) {
        char ssidBuf[33];
        memcpy(ssidBuf, conf.sta.ssid, 32);
        ssidBuf[32] = '\0';
        return String(ssidBuf);
    }
    return "";
}

// MARK: Minimal captive portal HTML
static const char PORTAL_HTML[] PROGMEM = R"rawliteral(
<!DOCTYPE html><html><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>WiFi Setup</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:#0f1923;color:#e0e8ef;display:flex;justify-content:center;align-items:center;min-height:100vh;padding:16px}
.card{background:rgba(22,34,49,0.85);border:1px solid rgba(82,183,136,0.15);border-radius:16px;padding:32px 32px 16px;max-width:400px;width:100%;backdrop-filter:blur(10px);box-shadow:0 4px 24px rgba(0,0,0,0.3)}
h1{font-size:1.4rem;margin-bottom:8px;color:#52b788;font-weight:600}
h2{font-size:1rem;margin-bottom:16px;color:#8a9bb0;font-weight:normal}
.net{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;margin:6px 0;background:#1a2d40;border:1px solid rgba(255,255,255,0.06);border-radius:8px;cursor:pointer;transition:all 0.2s ease}
.net:hover{border-color:#52b788;background:rgba(82,183,136,0.08)}
.net .ssid{font-weight:600;color:#e0e8ef}
.net .rssi{font-size:0.8rem;color:#8a9bb0}
input[type=text],input[type=password]{width:100%;padding:12px;margin:8px 0;border:1px solid rgba(255,255,255,0.06);border-radius:8px;background:#1a2d40;color:#e0e8ef;font-size:1rem;transition:border-color 0.2s ease}
input[type=text]:focus,input[type=password]:focus{outline:none;border-color:#52b788}
button{width:100%;padding:14px;margin-top:12px;border:none;border-radius:8px;background:#52b788;color:#fff;font-size:1rem;font-weight:600;cursor:pointer;transition:background 0.2s ease}
button:hover{background:#40916c}
button:disabled{background:#1a2d40 !important;color:#5a6d80 !important;border:1px solid rgba(255,255,255,0.06) !important;cursor:not-allowed;opacity:0.6}
.msg{margin-top:14px;margin-bottom:2px;font-size:0.9rem;display:none;font-weight:600;border-radius:8px;padding:12px 16px;align-items:center;gap:10px;text-align:left;border:1px solid transparent;transition:all 0.3s ease}
@keyframes slide-down{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
@keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
.msg-icon{flex-shrink:0;display:block}
.msg-icon.spinner{animation:spin 1s linear infinite}
.msg-text{flex-grow:1}
.msg.info{display:flex;background:rgba(138,155,176,0.08);border-color:rgba(138,155,176,0.18);color:#8a9bb0;animation:slide-down 0.3s cubic-bezier(0.4,0,0.2,1) forwards}
.msg.ok{display:flex;background:rgba(82,183,136,0.08);border-color:rgba(82,183,136,0.18);color:#52b788;animation:slide-down 0.3s cubic-bezier(0.4,0,0.2,1) forwards}
.msg.err{display:flex;background:rgba(231,76,60,0.08);border-color:rgba(231,76,60,0.18);color:#e74c3c;animation:slide-down 0.3s cubic-bezier(0.4,0,0.2,1) forwards}
.scan-btn{background:#1a2d40;border:1px solid rgba(255,255,255,0.06);color:#e0e8ef;margin-bottom:12px}
.scan-btn:hover{background:rgba(255,255,255,0.08)}
#networks{max-height:200px;overflow-y:auto;margin-bottom:16px}
.lang-dropdown { position: relative; width: 100%; margin-bottom: 12px; text-align: left; }
.lang-dropdown-trigger { width: 100%; height: 38px; padding: 0 12px; background: #1a2d40; border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 8px; color: #e0e8ef; font-size: 0.9rem; cursor: pointer; display: flex; align-items: center; gap: 8px; justify-content: space-between; transition: border-color 0.2s ease; }
.lang-dropdown-trigger:focus { outline: none; border-color: #52b788; }
.lang-dropdown-trigger .selected-val { display: flex; align-items: center; gap: 8px; }
.lang-dropdown-trigger .selected-val svg { width: 18px; height: 14px; border-radius: 1px; display: block; }
.lang-dropdown-trigger .arrow-icon { font-size: 0.7rem; color: #8a9bb0; transition: transform 0.2s ease; }
.lang-dropdown.open .lang-dropdown-trigger .arrow-icon { transform: rotate(180deg); }
.lang-dropdown-options { display: none; position: absolute; bottom: calc(100% + 6px); left: 0; right: 0; background: #162231; border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 8px; box-shadow: 0 8px 40px rgba(0, 0, 0, 0.4); z-index: 1000; max-height: 240px; overflow-y: auto; }
.lang-dropdown.open .lang-dropdown-options { display: block; }
.lang-dropdown-option { padding: 10px 12px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 0.9rem; color: #8a9bb0; transition: background 0.2s ease, color 0.2s ease; }
.lang-dropdown-option:hover { background: rgba(255, 255, 255, 0.06); color: #e0e8ef; }
.lang-dropdown-option.active { background: #2d6a4f; color: #fff; }
.lang-dropdown-option svg { width: 18px; height: 14px; border-radius: 1px; display: block; }
.footer{text-decoration:none;text-align:center;font-size:0.75rem;color:#5a6d80;margin-top:12px}
.footer a{color:inherit;text-decoration:none}
.footer a:hover{color:#52b788}
</style></head><body>
<div class="card">
<div style="text-align:center; margin-bottom:16px;">
  <img src="/logo.svg" alt="Logo" style="max-height:70px; width:auto; display:inline-block;">
</div>
<h1 id="main-title" style="text-align:center;"></h1>
<h2 id="title" style="text-align:center;">WiFi Setup</h2>
<button id="scanbtn" class="scan-btn" onclick="scan()" style="display:flex;align-items:center;justify-content:center;gap:8px;">Scan Networks</button>
<div id="networks"></div>
<form onsubmit="return connect(event)">
<input type="text" id="ssid" placeholder="SSID" required>
<div style="position:relative;margin:8px 0">
  <input type="password" id="pw" placeholder="Password" style="margin:0">
  <span onclick="togglePW('pw', this)" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;color:#aaa;" title="Toggle Password">
    <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" style="display:block;"><path fill="none" d="M0 0h24v24H0z"/><path fill="currentColor" d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0"/></svg>
  </span>
</div>
<button type="submit" id="connbtn">Connect</button>
</form>
<div id="msg" class="msg"></div>
<button id="offbtn" class="scan-btn" style="background:#1a2d40;margin-top:12px" onclick="skip()">Skip / Offline Mode</button>
<div style="text-align:left; margin-bottom:15px; margin-top:15px;">
  <div class="lang-dropdown" id="lang-dropdown">
    <button type="button" class="lang-dropdown-trigger" id="lang-dropdown-trigger" onclick="toggleLangDropdown(event)">
      <span class="selected-val"></span>
      <span class="arrow-icon">▼</span>
    </button>
    <div class="lang-dropdown-options">
      <div class="lang-dropdown-option" data-value="de" onclick="selectLanguage('de')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#ffcd05" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-4H0z" />
          <path fill="#ed1f24" d="M0 14h36v9H0z" />
          <path fill="#141414" d="M32 5H4a4 4 0 0 0-4 4v5h36V9a4 4 0 0 0-4-4" />
        </svg>
        <span>Deutsch</span>
      </div>
      <div class="lang-dropdown-option" data-value="en" onclick="selectLanguage('en')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#00247d" d="M0 9.059V13h5.628zM4.664 31H13v-5.837zM23 25.164V31h8.335zM0 23v3.941L5.63 23zM31.337 5H23v5.837zM36 26.942V23h-5.631zM36 13V9.059L30.371 13zM13 5H4.664L13 10.837z" />
          <path fill="#cf1b2b" d="m25.14 23l9.712 6.801a4 4 0 0 0 .99-1.749L28.627 23zM13 23h-2.141l-9.711 6.8c.521.53 1.189.909 1.938 1.085L13 23.943zm10-10h2.141l9.711-6.8a4 4 0 0 0-1.937-1.085L23 12.057zm-12.141 0L1.148 6.2a4 4 0 0 0-.991 1.749L7.372 13z" />
          <path fill="#eee" d="M36 21H21v10h2v-5.836L31.335 31H32a4 4 0 0 0 2.852-1.199L25.14 23h3.487l7.215 5.052c.093-.337.158-.686.158-1.052v-.058L30.369 23H36zM0 21v2h5.63L0 26.941V27c0 1.091.439 2.078 1.148 2.8l9.711-6.8H13v.943l-9.914 6.941c.294.07.598.116.914.116h.664L13 25.163V31h2V21zM36 9a3.98 3.98 0 0 0-1.148-2.8L25.141 13H23v-.943l9.915-6.942A4 4 0 0 0 32 5h-.663L23 10.837V5h-2v10h15v-2h-5.629L36 9.059zM13 5v5.837L4.664 5H4a4 4 0 0 0-2.852 1.2l9.711 6.8H7.372L.157 7.949A4 4 0 0 0 0 9v.059L5.628 13H0v2h15V5z" />
          <path fill="#cf1b2b" d="M21 15V5h-6v10H0v6h15v10h6V21h15v-6z" />
        </svg>
        <span>English</span>
      </div>
      <div class="lang-dropdown-option" data-value="fr" onclick="selectLanguage('fr')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#ed2939" d="M36 27a4 4 0 0 1-4 4h-8V5h8a4 4 0 0 1 4 4z" />
          <path fill="#002495" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h8V5z" />
          <path fill="#eee" d="M12 5h12v26H12z" />
        </svg>
        <span>Français</span>
      </div>
      <div class="lang-dropdown-option" data-value="es" onclick="selectLanguage('es')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#c60b1e" d="M32 5H4a4 4 0 0 0-4 4v3h36V9a4 4 0 0 0-4-4" />
          <path fill="#ffc400" d="M0 12h36v12H0z" />
          <path fill="#c60b1e" d="M0 24v3a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-3H0z" />
          <path fill="#c60b1e" d="M9 16.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v3c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5z" />
        </svg>
        <span>Español</span>
      </div>
      <div class="lang-dropdown-option" data-value="it" onclick="selectLanguage('it')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#009246" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h8V5z" />
          <path fill="#f1f2f1" d="M12 5h12v26H12z" />
          <path fill="#ce2b37" d="M36 27a4 4 0 0 1-4 4h-8V5h8a4 4 0 0 1 4 4z" />
        </svg>
        <span>Italiano</span>
      </div>
      <div class="lang-dropdown-option" data-value="nl" onclick="selectLanguage('nl')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#21468b" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-5H0z" />
          <path fill="#ae1c28" d="M32 5H4a4 4 0 0 0-4 4v5h36V9a4 4 0 0 0-4-4" />
          <path fill="#eee" d="M0 14h36v8H0z" />
        </svg>
        <span>Nederlands</span>
      </div>
      <div class="lang-dropdown-option" data-value="da" onclick="selectLanguage('da')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#c8102e" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4" />
          <path fill="#eee" d="M10 5h4v26h-4zM0 16h36v4H0z" />
        </svg>
        <span>Dansk</span>
      </div>
      <div class="lang-dropdown-option" data-value="pl" onclick="selectLanguage('pl')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#dc143c" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V18H0z" />
          <path fill="#eee" d="M32 5H4a4 4 0 0 0-4 4v9h36V9a4 4 0 0 0-4-4z" />
        </svg>
        <span>Polski</span>
      </div>
      <div class="lang-dropdown-option" data-value="pt" onclick="selectLanguage('pt')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#006600" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h10V5H4z" />
          <path fill="#ff0000" d="M32 5H14v26h18a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4z" />
          <circle fill="#ffcc00" cx="14" cy="18" r="4.5" />
          <circle fill="#ff0000" cx="14" cy="18" r="3" />
          <rect fill="#ffffff" x="12.5" y="16.5" width="3" height="3" rx="0.5" />
        </svg>
        <span>Português</span>
      </div>
      <div class="lang-dropdown-option" data-value="sv" onclick="selectLanguage('sv')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#005293" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4" />
          <path fill="#fecb00" d="M10 5h4v26h-4zM0 16h36v4H0z" />
        </svg>
        <span>Svenska</span>
      </div>
      <div class="lang-dropdown-option" data-value="no" onclick="selectLanguage('no')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#ba0c2f" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4" />
          <path fill="#ffffff" d="M9 5h6v26H9zM0 15h36v6H0z" />
          <path fill="#00205b" d="M11 5h2v26h-2zM0 17h36v2H0z" />
        </svg>
        <span>Norsk</span>
      </div>
      <div class="lang-dropdown-option" data-value="cs" onclick="selectLanguage('cs')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
          <path fill="#d7141a" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V18H0z" />
          <path fill="#ffffff" d="M32 5H4a4 4 0 0 0-4 4v9h36V9a4 4 0 0 0-4-4z" />
          <path fill="#11457e" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4l14-13z" />
        </svg>
        <span>Čeština</span>
      </div>
    </div>
  </div>
</div>
<div class="footer"> <a href="https://github.com/CodeDevMLH/ESP32-GardenSprinklerSystem" class="footer">CodeDevMLH</a><span> &bull; Version 2.4.0</span></div>
</div>
<script>
const ICONS = {
  scan: '<svg xmlns="http://www.w3.org/2000/svg" width="1.1em" height="1.1em" viewBox="0 0 24 24" style="vertical-align:middle;"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M11.275 20.275L1.525 10.5q-.3-.3-.45-.7T.95 9t.175-.775t.5-.65q2.05-1.75 4.875-2.663T12 4q2.775 0 5.563.925t4.912 2.75q.3.275.463.613t.187.712t-.112.75t-.413.65q-2.025-2.025-4.75-3.213T12 6q-2.575 0-4.875.813t-4.2 2.262l9.775 9.8q.275.275.275.688t-.275.712q-.3.3-.712.3t-.713-.3M20.9 19.3l-1.875-1.85q-.45.275-.95.413T17 18q-1.7 0-2.85-1.15T13 14t1.15-2.85T17 10t2.85 1.15T21 14q0 .575-.137 1.075t-.413.95L22.3 17.9q.275.275.288.688t-.288.712q-.275.275-.7.275t-.7-.275m-2.475-3.875Q19 14.85 19 14t-.575-1.425T17 12t-1.425.575T15 14t.575 1.425T17 16t1.425-.575M12 19.575"/></svg>',
  show_pw: '<svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" style="vertical-align:middle;display:block;"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0"/></svg>',
  hide_pw: '<svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" style="vertical-align:middle;display:block;"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M2 5.27L3.28 4L20 20.72L18.73 22l-3.08-3.08c-1.15.38-2.37.58-3.65.58c-5 0-9.27-3.11-11-7.5c.69-1.76 1.79-3.31 3.19-4.54zM12 9a3 3 0 0 1 3 3a3 3 0 0 1-.17 1L11 9.17A3 3 0 0 1 12 9m0-4.5c5 0 9.27 3.11 11 7.5a11.8 11.8 0 0 1-4 5.19l-1.42-1.43A9.86 9.86 0 0 0 20.82 12A9.82 9.82 0 0 0 12 6.5c-1.09 0-2.16.18-3.16.5L7.3 5.47c1.44-.62 3.03-.97 4.7-.97M3.18 12A9.82 9.82 0 0 0 12 17.5c.69 0 1.37-.07 2-.21L11.72 15A3.064 3.064 0 0 1 9 12.28L5.6 8.87c-.99.85-1.82 1.91-2.42 3.13"/></svg>',
  lock: '<svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" style="vertical-align:middle;"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M17.85 20q-.35 0-.6-.25t-.25-.6v-3.3q0-.35.25-.6t.6-.25H18v-1q0-.825.588-1.412T20 12t1.413.588T22 14v1h.15q.35 0 .6.25t.25.6v3.3q0 .35-.25.6t-.6.25zM19 15h2v-1q0-.425-.288-.712T20 13t-.712.288T19 14zm-8.412 4.413Q10 18.825 10 18t.588-1.412T12 16t1.413.588T14 18t-.587 1.413T12 20t-1.412-.587M12 13q-1.025 0-1.987.263t-1.838.787q-.55.35-1.187.325T5.9 13.9q-.425-.425-.413-1.037T6 11.9q1.325-.925 2.85-1.412T12 10q1.275 0 2.475.3t2.325.875q-.6.5-.987 1.163t-.613 1.387q-.75-.35-1.562-.537T12 13M7.7 7.688q-2.075.687-3.825 2.037q-.5.4-1.137.388T1.65 9.65q-.425-.425-.425-1.05t.5-1q2.2-1.75 4.825-2.675T12 4t5.45.925T22.275 7.6q.5.375.5 1t-.425 1.05q-.45.45-1.088.463t-1.137-.388q-1.75-1.35-3.825-2.037T12 7t-4.3.688"/></svg>',
  unlock: '<svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" style="vertical-align:middle;"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M12 7q-2.2 0-4.288.688T3.875 9.724q-.5.4-1.137.388T1.65 9.65q-.425-.425-.425-1.05t.5-1q2.2-1.75 4.838-2.675T12 4q2.825 0 5.45.925T22.275 7.6q.5.375.5 1t-.425 1.05q-.45.45-1.088.463t-1.137-.388q-1.75-1.35-3.825-2.037T12 7m0 6q-1.025 0-1.987.263t-1.838.787q-.55.35-1.187.325T5.9 13.9q-.425-.425-.413-1.037T6 11.9q1.325-.925 2.85-1.412T12 10t3.15.488T18 11.9q.5.35.513.963T18.1 13.9q-.45.45-1.088.475t-1.187-.325q-.875-.525-1.837-.788T12 13m-1.412 6.413Q10 18.825 10 18t.588-1.412T12 16t1.413.588T14 18t-.587 1.413T12 20t-1.412-.587"/></svg>',
  lock_symbol: '<svg xmlns="http://www.w3.org/2000/svg" width="0.8em" height="0.8em" viewBox="0 0 24 24" style="vertical-align:middle;margin-left:4px;color:#95a5a6;"><path d="M0 0h24v24H0z" fill="none"/><path fill="currentColor" d="M6 22q-.825 0-1.412-.587T4 20V10q0-.825.588-1.412T6 8h1V6q0-2.075 1.463-3.537T12 1t3.538 1.463T17 6v2h1q.825 0 1.413.588T20 10v10q0 .825-.587 1.413T18 22zm0-2h12V10H6zm7.413-3.588Q14 15.826 14 15t-.587-1.412T12 13t-1.412.588T10 15t.588 1.413T12 17t1.413-.587M9 8h6V6q0-1.25-.875-2.125T12 3t-2.125.875T9 6zM6 20V10z"/></svg>'
};

const tx = {
  de: { tt: "Gartensprenger Einrichtung", mt: "Gartensprenger", t: "WLAN Konfiguration", s: "Netzwerke suchen", ing: "Suche...", sid: "SSID", pw: "Passwort", c: "Verbinden", mc: "Verbinde...", mo: "Verbunden! IP: ", mf: "Fehler: ", es: "Scan fehlgeschlagen", ec: "Verbindungsfehler", nn: "Keine Netzwerke gefunden", ob: "Überspringen / Offline-Modus (Bewässerung ohne WLAN)", om: "Starte Offline-Modus..." },
  en: { tt: "Garden sprinkler setup", mt: "Garden sprinkler", t: "WiFi Setup", s: "Scan Networks", ing: "Scanning...", sid: "SSID", pw: "Password", c: "Connect", mc: "Connecting...", mo: "Connected! IP: ", mf: "Failed: ", es: "Scan failed", ec: "Connection error", nn: "No networks found", ob: "Skip / Offline Mode (Irrigation without WiFi)", om: "Starting offline mode..." },
  fr: { tt: "Arrosage du jardin aménagement", mt: "Arrosage du jardin", t: "Configuration WiFi", s: "Rechercher les réseaux", ing: "Recherche...", sid: "SSID", pw: "Mot de passe", c: "Connecter", mc: "Connexion...", mo: "Connecté! IP: ", mf: "Échec: ", es: "Échec de l'analyse", ec: "Erreur de connexion", nn: "Aucun réseau trouvé", ob: "Ignorer / Mode hors ligne (Arrosage sans WiFi)", om: "Démarrage du mode hors ligne..." },
  es: { tt: "Configuración del aspersor de jardín", mt: "Aspersor de jardín", t: "Configuración WiFi", s: "Buscar redes", ing: "Buscando...", sid: "SSID", pw: "Contraseña", c: "Conectar", mc: "Conectando...", mo: "¡Conectado! IP: ", mf: "Error: ", es: "Error de búsqueda", ec: "Error de conexión", nn: "No se encontraron redes", ob: "Omitir / Modo sin conexión (Riego sin WiFi)", om: "Iniciando modo sin conexión..." },
  it: { tt: "Configurazione irrigatore da giardino", mt: "Irrigatore da giardino", t: "Configurazione Wi-Fi", s: "Cerca reti", ing: "Ricerca...", sid: "SSID", pw: "Password", c: "Connetti", mc: "Connessione in corso...", mo: "Connesso! IP: ", mf: "Errore: ", es: "Ricerca fallita", ec: "Errore di connessione", nn: "Nessuna rete trovata", ob: "Salta / Modalità offline (Irrigazione senza Wi-Fi)", om: "Avvio modalità offline..." },
  nl: { tt: "Tuinsproeier installatie", mt: "Tuinsproeier", t: "Wi-Fi configuratie", s: "Netwerken zoeken", ing: "Zoeken...", sid: "SSID", pw: "Wachtwoord", c: "Verbinden", mc: "Verbinden...", mo: "Verbonden! IP: ", mf: "Fout: ", es: "Scannen mislukt", ec: "Verbindingsfout", nn: "Geen netwerken gevonden", ob: "Overslaan / Offline-modus (Bewatering zonder Wi-Fi)", om: "Offline-modus starten..." },
  da: { tt: "Havevander opsætning", mt: "Havevander", t: "Wi-Fi konfiguration", s: "Søg netværk", ing: "Søger...", sid: "SSID", pw: "Adgangskode", c: "Forbind", mc: "Opretter forbindelse...", mo: "Forbundet! IP: ", mf: "Fejl: ", es: "Søgning mislykkedes", ec: "Forbindelsesfejl", nn: "Ingen netværk fundet", ob: "Spring over / Offline-tilstand (Vanding uden Wi-Fi)", om: "Starter offline-tilstand..." },
  pl: { tt: "Konfiguracja zraszacza ogrodowego", mt: "Zraszacz ogrodowy", t: "Konfiguracja Wi-Fi", s: "Skanuj sieci", ing: "Wyszukiwanie...", sid: "SSID", pw: "Hasło", c: "Połącz", mc: "Łączenie...", mo: "Połączono! IP: ", mf: "Błąd: ", es: "Błąd skanowania", ec: "Błąd połączenia", nn: "Nie znaleziono sieci", ob: "Pomiń / Tryb offline (Nawadnianie bez Wi-Fi)", om: "Uruchamianie trybu offline..." },
  pt: { tt: "Configuração do irrigador de jardim", mt: "Irrigador de jardim", t: "Configuração Wi-Fi", s: "Procurar redes", ing: "Procurando...", sid: "SSID", pw: "Senha", c: "Conectar", mc: "Conectando...", mo: "Conectado! IP: ", mf: "Erro: ", es: "Falha na busca", ec: "Erro de conexão", nn: "Nenhuma rede encontrada", ob: "Pular / Modo offline (Irrigação sem Wi-Fi)", om: "Iniciando modo offline..." },
  sv: { tt: "Trädgårdsspridare installation", mt: "Trädgårdsspridare", t: "Wi-Fi-konfiguration", s: "Sök nätverk", ing: "Söker...", sid: "SSID", pw: "Lösenord", c: "Anslut", mc: "Ansluter...", mo: "Ansluten! IP: ", mf: "Fel: ", es: "Sökning misslyckades", ec: "Anslutningsfel", nn: "Inga nätverk hittades", ob: "Hoppa över / Offlineläge (Bevattning utan Wi-Fi)", om: "Startar offlineläge..." },
  no: { tt: "Hagevanner oppsett", mt: "Hagevanner", t: "Wi-Fi-konfigurasjon", s: "Søk nettverk", ing: "Søker...", sid: "SSID", pw: "Passord", c: "Koble til", mc: "Kobler til...", mo: "Tilkoblet! IP: ", mf: "Feil: ", es: "Søking mislyktes", ec: "Tilkoblingsfeil", nn: "Ingen nettverk funnet", ob: "Hopp over / Frakoblet modus (Vanning uten Wi-Fi)", om: "Starter frakoblet modus..." },
  cs: { tt: "Nastavení zahradního zavlažovače", mt: "Zahradní zavlažovač", t: "Konfigurace Wi-Fi", s: "Hledat sítě", ing: "Vyhledávání...", sid: "SSID", pw: "Heslo", c: "Připojit", mc: "Připojování...", mo: "Připojeno! IP: ", mf: "Chyba: ", es: "Vyhledávání selhalo", ec: "Chyba připojení", nn: "Nebyly nalezeny žádné sítě", ob: "Přeskočit / Režim offline (Zavlažování bez Wi-Fi)", om: "Spouštění režimu offline..." }
};
let tr;
let currentLang = 'en';
function changeLanguage(l) {
  if (!tx[l]) l = 'en';
  currentLang = l;
  tr = tx[l];
  document.getElementById('main-title').textContent = tr.mt;
  document.title = tr.tt;
  document.getElementById('title').textContent = tr.t;
  document.getElementById('scanbtn').innerHTML = ICONS.scan + ' <span>' + tr.s + '</span>';
  document.getElementById('ssid').placeholder = tr.sid;
  document.getElementById('pw').placeholder = tr.pw;
  document.getElementById('connbtn').textContent = tr.c;
  document.getElementById('offbtn').textContent = tr.ob;
}

const FLAGS = {
  de: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#ffcd05" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-4H0z"/><path fill="#ed1f24" d="M0 14h36v9H0z"/><path fill="#141414" d="M32 5H4a4 4 0 0 0-4 4v5h36V9a4 4 0 0 0-4-4"/></svg>`,
  en: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#00247d" d="M0 9.059V13h5.628zM4.664 31H13v-5.837zM23 25.164V31h8.335zM0 23v3.941L5.63 23zM31.337 5H23v5.837zM36 26.942V23h-5.631zM36 13V9.059L30.371 13zM13 5H4.664L13 10.837z"/><path fill="#cf1b2b" d="m25.14 23l9.712 6.801a4 4 0 0 0 .99-1.749L28.627 23zM13 23h-2.141l-9.711 6.8c.521.53 1.189.909 1.938 1.085L13 23.943zm10-10h2.141l9.711-6.8a4 4 0 0 0-1.937-1.085L23 12.057zm-12.141 0L1.148 6.2a4 4 0 0 0-.991 1.749L7.372 13z"/><path fill="#eee" d="M36 21H21v10h2v-5.836L31.335 31H32a4 4 0 0 0 2.852-1.199L25.14 23h3.487l7.215 5.052c.093-.337.158-.686.158-1.052v-.058L30.369 23H36zM0 21v2h5.63L0 26.941V27c0 1.091.439 2.078 1.148 2.8l9.711-6.8H13v.943l-9.914 6.941c.294.07.598.116.914.116h.664L13 25.163V31h2V21zM36 9a3.98 3.98 0 0 0-1.148-2.8L25.141 13H23v-.943l9.915-6.942A4 4 0 0 0 32 5h-.663L23 10.837V5h-2v10h15v-2h-5.629L36 9.059zM13 5v5.837L4.664 5H4a4 4 0 0 0-2.852 1.2l9.711 6.8H7.372L.157 7.949A4 4 0 0 0 0 9v.059L5.628 13H0v2h15V5z"/><path fill="#cf1b2b" d="M21 15V5h-6v10H0v6h15v10h6V21h15v-6z"/></svg>`,
  fr: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#ed2939" d="M36 27a4 4 0 0 1-4 4h-8V5h8a4 4 0 0 1 4 4z"/><path fill="#002495" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h8V5z"/><path fill="#eee" d="M12 5h12v26H12z"/></svg>`,
  es: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#c60b1e" d="M32 5H4a4 4 0 0 0-4 4v3h36V9a4 4 0 0 0-4-4"/><path fill="#ffc400" d="M0 12h36v12H0z"/><path fill="#c60b1e" d="M0 24v3a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-3H0z"/><path fill="#c60b1e" d="M9 16.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v3c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5z"/></svg>`,
  it: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#009246" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h8V5z"/><path fill="#f1f2f1" d="M12 5h12v26H12z"/><path fill="#ce2b37" d="M36 27a4 4 0 0 1-4 4h-8V5h8a4 4 0 0 1 4 4z"/></svg>`,
  nl: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#21468b" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-5H0z"/><path fill="#ae1c28" d="M32 5H4a4 4 0 0 0-4 4v5h36V9a4 4 0 0 0-4-4"/><path fill="#eee" d="M0 14h36v8H0z"/></svg>`,
  da: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#c8102e" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4"/><path fill="#eee" d="M10 5h4v26h-4zM0 16h36v4H0z"/></svg>`,
  pl: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#dc143c" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V18H0z"/><path fill="#eee" d="M32 5H4a4 4 0 0 0-4 4v9h36V9a4 4 0 0 0-4-4z"/></svg>`,
  pt: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#006600" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h10V5H4z"/><path fill="#ff0000" d="M32 5H14v26h18a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4z"/><circle fill="#ffcc00" cx="14" cy="18" r="4.5"/><circle fill="#ff0000" cx="14" cy="18" r="3"/><rect fill="#ffffff" x="12.5" y="16.5" width="3" height="3" rx="0.5"/></svg>`,
  sv: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#005293" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4"/><path fill="#fecb00" d="M10 5h4v26h-4zM0 16h36v4H0z"/></svg>`,
  no: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#ba0c2f" d="M32 5H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4"/><path fill="#ffffff" d="M9 5h6v26H9zM0 15h36v6H0z"/><path fill="#00205b" d="M11 5h2v26h-2zM0 17h36v2H0z"/></svg>`,
  cs: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#d7141a" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V18H0z"/><path fill="#ffffff" d="M32 5H4a4 4 0 0 0-4 4v9h36V9a4 4 0 0 0-4-4z"/><path fill="#11457e" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4l14-13z"/></svg>`
};

function toggleLangDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById('lang-dropdown');
  if (dd) dd.classList.toggle('open');
}

function selectLanguage(l, saveToServer = true) {
  if (!tx[l]) l = 'en';
  changeLanguage(l);
  localStorage.setItem('lang', l);

  if (saveToServer) {
    fetch('/api/wifi/language', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language: l })
    }).catch(() => {});
  }
  
  const triggerVal = document.querySelector('#lang-dropdown-trigger .selected-val');
  if (triggerVal) {
    const flag = FLAGS[l] || '';
    const name = {
      de: 'Deutsch', en: 'English', fr: 'Français',
      es: 'Español', it: 'Italiano', nl: 'Nederlands',
      da: 'Dansk', pl: 'Polski', pt: 'Português',
      sv: 'Svenska', no: 'Norsk', cs: 'Čeština'
    }[l] || l;
    triggerVal.innerHTML = `${flag} <span>${name}</span>`;
  }
  
  document.querySelectorAll('.lang-dropdown-option').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-value') === l);
  });
  
  const dd = document.getElementById('lang-dropdown');
  if (dd) dd.classList.remove('open');
}

// Close language dropdown when clicking outside
document.addEventListener('click', (e) => {
  const dd = document.getElementById('lang-dropdown');
  if (dd && !dd.contains(e.target)) {
    dd.classList.remove('open');
  }
});

let initLang = localStorage.getItem('lang') || navigator.language.substring(0, 2);
selectLanguage(initLang, false);
fetch('/api/wifi/status').then(r => r.json()).then(st => {
  if (st.language && tx[st.language] && !localStorage.getItem('lang')) {
    selectLanguage(st.language, false);
  }
}).catch(() => {});
function scan() {
  document.getElementById('networks').innerHTML = '<div style="text-align:center;padding:20px">' + tr.ing + '</div>';
  doScan();
}
function doScan() {
  fetch('/api/wifi/scan').then(r => {
    if (r.status === 202) {
      setTimeout(doScan, 1500);
      return null;
    }
    return r.json();
  }).then(d => {
    if (!d) return;
    let h = '';
    d.forEach(n => {
      const isSecure = n.enc;
      const lockIcon = isSecure ? ICONS.lock : ICONS.unlock;
      const suffixLock = isSecure ? ' ' + ICONS.lock_symbol : '';
      h += '<div class="net" onclick="document.getElementById(\'ssid\').value=\'' + n.ssid.replace(/'/g, "\\'") + '\'" style="display:flex;align-items:center;justify-content:space-between;gap:10px;">';
      h += '<div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;align-items:center;color:#52b788;">' + lockIcon + '</span><span class="ssid">'+n.ssid+suffixLock+'</span></div>';
      h += '<span class="rssi">' + n.rssi + ' dBm</span></div>';
    });
    document.getElementById('networks').innerHTML = h || '<div style="text-align:center;padding:10px">' + tr.nn + '</div>';
  }).catch(() => { document.getElementById('networks').innerHTML = '<div style="text-align:center;padding:10px;color:#e74c3c">' + tr.es + '</div>'; });
}
function showMessage(type, text) {
  let m = document.getElementById('msg');
  let iconHtml = '';
  if (type === 'info') {
    iconHtml = '<svg class="msg-icon spinner" xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 3a9 9 0 1 0 9 9"/></svg>';
  } else if (type === 'ok') {
    iconHtml = '<svg class="msg-icon" xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
  } else if (type === 'err') {
    iconHtml = '<svg class="msg-icon" xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  }
  m.className = 'msg ' + type;
  m.innerHTML = iconHtml + '<span class="msg-text">' + text + '</span>';
}

function connect(e) {
  e.preventDefault();
  let s = document.getElementById('ssid'), p = document.getElementById('pw'), btn = document.getElementById('connbtn');
  let offbtn = document.getElementById('offbtn'), scanbtn = document.getElementById('scanbtn');
  s.disabled = true; p.disabled = true; btn.disabled = true; offbtn.disabled = true; scanbtn.disabled = true;
  showMessage('info', tr.mc);
  fetch('/api/wifi/connect', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ssid: s.value, password: p.value, language: currentLang })
  }).then(r => r.json()).then(d => {
    if (d.success) {
      let check = setInterval(() => {
        fetch('/api/wifi/status').then(r => r.json()).then(st => {
          if (st.status === 'connected') {
            clearInterval(check);
            showMessage('ok', tr.mo + st.ip);
            setTimeout(() => { window.location = 'http://' + st.ip; }, 3000);
          } else if (st.status === 'failed') {
            clearInterval(check);
            showMessage('err', tr.mf + " (Failed)");
            s.disabled = false; p.disabled = false; btn.disabled = false; offbtn.disabled = false; scanbtn.disabled = false;
          }
        }).catch(() => {});
      }, 1500);
    } else {
      showMessage('err', tr.mf + d.message);
      s.disabled = false; p.disabled = false; btn.disabled = false; offbtn.disabled = false; scanbtn.disabled = false;
    }
  }).catch(() => {
    showMessage('err', tr.ec);
    s.disabled = false; p.disabled = false; btn.disabled = false; offbtn.disabled = false; scanbtn.disabled = false;
  });
  return false;
}

function skip() {
  showMessage('ok', tr.om);
  fetch('/api/wifi/skip').then(() => { setTimeout(() => { window.location = '/'; }, 2000); });
}
function togglePW(id, el) {
  let i = document.getElementById(id);
  if (i.type === 'password') { i.type = 'text'; el.innerHTML = ICONS.hide_pw; }
  else { i.type = 'password'; el.innerHTML = ICONS.show_pw; }
}
scan();
</script></body></html>
)rawliteral";

// MARK: Portal web server setup
void setupRoutes() {
    auto portalFilter = [](AsyncWebServerRequest* request) { return portalActive; };

    server
        .on("/", HTTP_GET,
            [](AsyncWebServerRequest* request) { request->send(200, "text/html", PORTAL_HTML); })
        .setFilter(portalFilter);

    // Captive portal detection URLs
    server.on("/generate_204", HTTP_GET, [](AsyncWebServerRequest* r) { r->redirect("/"); })
        .setFilter(portalFilter);
    server.on("/fwlink", HTTP_GET, [](AsyncWebServerRequest* r) { r->redirect("/"); })
        .setFilter(portalFilter);
    server.on("/hotspot-detect.html", HTTP_GET, [](AsyncWebServerRequest* r) { r->redirect("/"); })
        .setFilter(portalFilter);
    server.on("/connecttest.txt", HTTP_GET, [](AsyncWebServerRequest* r) { r->redirect("/"); })
        .setFilter(portalFilter);

    server
        .on("/api/wifi/scan", HTTP_GET,
            [](AsyncWebServerRequest* request) {
                int n = WiFi.scanComplete();
                if (n == WIFI_SCAN_FAILED) {
                    WiFi.scanNetworks(true);  // async
                    request->send(202, "application/json", "{\"status\":\"scanning\"}");
                    return;
                }
                if (n == WIFI_SCAN_RUNNING) {
                    request->send(202, "application/json", "{\"status\":\"scanning\"}");
                    return;
                }

                String json = "[";
                for (int i = 0; i < n; i++) {
                    if (i > 0) json += ",";
                    json += "{\"ssid\":\"" + escapeJsonString(WiFi.SSID(i)) + "\",";
                    json += "\"rssi\":" + String(WiFi.RSSI(i)) + ",";
                    json += "\"enc\":" +
                            String(WiFi.encryptionType(i) != WIFI_AUTH_OPEN ? "true" : "false") +
                            "}";
                }
                json += "]";
                WiFi.scanDelete();
                WiFi.scanNetworks(true);  // Start new scan
                request->send(200, "application/json", json);
            })
        .setFilter(portalFilter);

    server
        .on(
            "/api/wifi/language", HTTP_POST, [](AsyncWebServerRequest* request) {}, NULL,
            [](AsyncWebServerRequest* request, uint8_t* data, size_t len, size_t index,
               size_t total) {
                String body;
                for (size_t i = 0; i < len; i++) body += (char)data[i];

                JsonDocument doc;
                if (!deserializeJson(doc, body)) {
                    if (doc["language"].is<const char*>()) {
                        String newLang = doc["language"].as<String>();
                        if (newLang.length() > 0 && config.language != newLang) {
                            config.language = newLang;
                            saveConfig(configFilePath);
                            printFormatted(
                                "WiFi Portal: Language changed to '%s' and saved to config.\n",
                                config.language.c_str());
                        }
                    }
                }
                request->send(200, "application/json", "{\"success\":true}");
            })
        .setFilter(portalFilter);

    server
        .on(
            "/api/wifi/connect", HTTP_POST, [](AsyncWebServerRequest* request) {}, NULL,
            [](AsyncWebServerRequest* request, uint8_t* data, size_t len, size_t index,
               size_t total) {
                String body;
                for (size_t i = 0; i < len; i++) body += (char)data[i];

                JsonDocument doc;
                if (deserializeJson(doc, body)) {
                    request->send(400, "application/json",
                                  "{\"success\":false,\"message\":\"Invalid JSON\"}");
                    return;
                }

                String ssid = doc["ssid"] | "";
                String pw   = doc["password"] | "";

                if (ssid.isEmpty()) {
                    request->send(400, "application/json",
                                  "{\"success\":false,\"message\":\"SSID required\"}");
                    return;
                }

                if (doc["language"].is<const char*>()) {
                    String newLang = doc["language"].as<String>();
                    if (newLang.length() > 0 && config.language != newLang) {
                        config.language = newLang;
                        saveConfig(configFilePath);
                        printFormatted("WiFi Portal: Language set to '%s' and saved to config.\n",
                                       config.language.c_str());
                    }
                }

                printFormatted("Portal connection requested for SSID: %s\n", ssid.c_str());
                WiFi.begin(ssid.c_str(), pw.c_str());

                // Do NOT block async_tcp! Return success immediately.
                // The frontend will poll /api/wifi/status to wait for the connection.
                request->send(200, "application/json", "{\"success\":true}");
            })
        .setFilter(portalFilter);

    server
        .on("/api/wifi/status", HTTP_GET,
            [](AsyncWebServerRequest* request) {
                wl_status_t status = WiFi.status();
                String langProp    = ",\"language\":\"" + config.language + "\"";
                if (status == WL_CONNECTED) {
                    String ip = WiFi.localIP().toString();
                    request->send(
                        200, "application/json",
                        "{\"status\":\"connected\",\"ip\":\"" + ip + "\"" + langProp + "}");
                } else if (status == WL_CONNECT_FAILED || status == WL_NO_SSID_AVAIL) {
                    request->send(200, "application/json",
                                  "{\"status\":\"failed\"" + langProp + "}");
                } else {
                    request->send(200, "application/json",
                                  "{\"status\":\"connecting\"" + langProp + "}");
                }
            })
        .setFilter(portalFilter);

    server
        .on("/api/wifi/skip", HTTP_GET,
            [](AsyncWebServerRequest* request) {
                config.sys.offlineMode = true;
                saveConfig(configFilePath);
                request->send(200, "application/json", "{\"success\":true}");
                portalActive = false;  // Unblock the begin() loop
            })
        .setFilter(portalFilter);
}

// MARK: Portal control
static void startAPMode() {
    println("Starting WiFi AP for configuration...");
    WiFi.mode(WIFI_AP_STA);
    if (config.network.apPassword.length() >= 8) {
        WiFi.softAP(currentApName, config.network.apPassword.c_str());
    } else {
        WiFi.softAP(currentApName);
    }

    IPAddress apIP = WiFi.softAPIP();
    printFormatted("AP started: %s  IP: %s\n", currentApName, apIP.toString().c_str());

    if (!dnsServer) dnsServer = new DNSServer();
    dnsServer->start(53, "*", apIP);

    server.begin();  // Start global webserver early for portal. Safe to call again later.

    portalActive = true;
    WiFi.scanNetworks(true);  // Start initial async scan
}

static void stopPortal(bool keepApActive) {
    if (!keepApActive) {
        if (dnsServer) {
            dnsServer->stop();
            delete dnsServer;
            dnsServer = nullptr;
        }
        WiFi.softAPdisconnect(true);
        WiFi.mode(WIFI_STA);
        println("WiFi portal and AP closed");
    } else {
        println("WiFi portal closed, AP kept active for offline mode");
    }
    portalActive = false;
}

// MARK: Public API
void begin(const char* apName, const char* apPassword, unsigned long timeoutMs) {
    currentApName = apName;
    if (config.sys.offlineMode) {
        println("Offline Mode is active. Starting Access Point directly...");
        startAPMode();
        portalActive = false;  // Disable setup portal mode to enable normal dashboard
        return;
    }

    WiFi.mode(WIFI_STA);
    WiFi.begin();  // Try saved credentials from NVS

    println("Connecting to WiFi...");
    String savedSSID = getSavedSSID();
    if (savedSSID.length() > 0) {
        printFormatted("Attempting connection to saved SSID: %s\n", savedSSID.c_str());
    } else {
        println("No saved WiFi credentials found in NVS.");
    }
    unsigned long start   = millis();
    unsigned long lastDot = 0;
    while (WiFi.status() != WL_CONNECTED && (millis() - start) < timeoutMs) {
        applyChannelOutputs();
        if (millis() - lastDot >= 500) {
            lastDot = millis();
            print(".");
        }
        delay(20);
    }
    println("");

    if (WiFi.status() == WL_CONNECTED) {
        connected = true;
        printFormatted("Connected to %s  IP: %s\n", WiFi.SSID().c_str(),
                       WiFi.localIP().toString().c_str());
        return;
    }

    println("WiFi connection failed - starting setup portal");
    startAPMode();

    unsigned long portalStart = millis();
    // Block until connected via portal or offline mode requested
    while (!connected && portalActive) {
        if (dnsServer) dnsServer->processNextRequest();

        // Auto-retry connection every 5 minutes while in portal
        if (millis() - portalStart > 300000) {
            portalStart = millis();
            println("5 minutes passed in portal. Retrying WiFi connection...");
            String savedSSID = getSavedSSID();
            if (savedSSID.length() > 0) {
                printFormatted("Attempting background connection to SSID: %s\n", savedSSID.c_str());
                // Temporarily disable soft AP to avoid channel conflicts during reconnect
                println("Temporarily disabling AP to avoid channel conflicts...");
                if (dnsServer) dnsServer->stop();
                WiFi.softAPdisconnect(true);
                WiFi.mode(WIFI_STA);
                delay(100);

                println("Connecting...");
                WiFi.begin();
                unsigned long retryStart = millis();
                unsigned long lastDot    = 0;
                while (WiFi.status() != WL_CONNECTED && (millis() - retryStart) < 15000) {
                    applyChannelOutputs();
                    if (millis() - lastDot >= 500) {
                        lastDot = millis();
                        print(".");
                    }
                    delay(20);
                }
                println("");

                if (WiFi.status() == WL_CONNECTED) {
                    connected    = true;
                    portalActive = false;
                    printFormatted("Connected successfully! IP: %s\n",
                                   WiFi.localIP().toString().c_str());
                    if (config.sys.offlineMode) {
                        config.sys.offlineMode = false;
                        saveConfig(configFilePath);
                        println(
                            "Deactivated Offline Mode because a Wi-Fi connection was established.");
                    }
                } else {
                    printFormatted("Retry failed (status: %d), restarting AP mode...\n",
                                   (int)WiFi.status());
                    // Restore AP mode
                    WiFi.mode(WIFI_AP_STA);
                    if (config.network.apPassword.length() >= 8) {
                        WiFi.softAP(currentApName, config.network.apPassword.c_str());
                    } else {
                        WiFi.softAP(currentApName);
                    }
                    if (dnsServer) dnsServer->start(53, "*", WiFi.softAPIP());
                    println("AP mode restored.");
                }
            } else {
                println("Skipping retry: No saved SSID in NVS.");
            }
        }

        if (WiFi.status() == WL_CONNECTED) {
            connected    = true;
            portalActive = false;
            printFormatted("Connected successfully! IP: %s\n", WiFi.localIP().toString().c_str());
            if (config.sys.offlineMode) {
                config.sys.offlineMode = false;
                saveConfig(configFilePath);
                println("Deactivated Offline Mode because a Wi-Fi connection was established.");
            }
        }
        applyChannelOutputs();
        delay(20);
    }

    // Allow AsyncWebServer to finish sending the response and the frontend to poll status
    delay(2000);

    // If connected, we close completely. If !connected, it means we skipped (offline mode), so keep
    // AP active.
    stopPortal(!connected);
}

// MARK: Loop handler
// for WiFi portal and auto-reconnect
void handleLoop() {
    if (dnsServer) {
        dnsServer->processNextRequest();
    }

    if (config.sys.offlineMode) {
        return;
    }

    // Auto-reconnect if connection lost
    if (WiFi.status() != WL_CONNECTED) {
        // Initialize lastReconnect to millis() on first run so we don't reconnect immediately
        static unsigned long lastReconnect = millis();

        // Retry connection every 5 minutes as requested
        if (millis() - lastReconnect > 300000) {
            lastReconnect    = millis();
            String savedSSID = getSavedSSID();
            if (savedSSID.length() > 0) {
                printFormatted("WiFi lost or offline - attempting reconnect to SSID: %s...\n",
                               savedSSID.c_str());
                // Temporarily disable soft AP to avoid channel conflicts during reconnect
                bool apWasActive = (WiFi.getMode() & WIFI_AP);
                if (apWasActive) {
                    println("Temporarily disabling AP to avoid channel conflicts...");
                    if (dnsServer) dnsServer->stop();
                    WiFi.softAPdisconnect(true);
                    WiFi.mode(WIFI_STA);
                    delay(100);
                }

                println("Connecting...");
                WiFi.begin();
                unsigned long retryStart = millis();
                unsigned long lastDot    = 0;
                while (WiFi.status() != WL_CONNECTED && (millis() - retryStart) < 15000) {
                    applyChannelOutputs();
                    if (millis() - lastDot >= 500) {
                        lastDot = millis();
                        print(".");
                    }
                    delay(20);
                }
                println("");

                if (WiFi.status() == WL_CONNECTED) {
                    connected = true;
                    printFormatted("WiFi reconnected successfully! IP: %s\n",
                                   WiFi.localIP().toString().c_str());
                } else {
                    printFormatted("Reconnect failed (status: %d).\n", (int)WiFi.status());
                    if (apWasActive) {
                        println("Restoring AP...");
                        WiFi.mode(WIFI_AP_STA);
                        if (config.network.apPassword.length() >= 8) {
                            WiFi.softAP(currentApName, config.network.apPassword.c_str());
                        } else {
                            WiFi.softAP(currentApName);
                        }
                        if (dnsServer) dnsServer->start(53, "*", WiFi.softAPIP());
                        println("AP mode restored.");
                    }
                }
            } else {
                println("WiFi lost or offline, but no saved SSID available to reconnect.");
            }
        }
        connected = false;
    } else if (!connected) {
        // Just transitioned to connected!
        connected = true;
        printFormatted("WiFi reconnected in background! IP: %s\n",
                       WiFi.localIP().toString().c_str());
        // Shut down AP and DNS server now that we are connected
        if (dnsServer) {
            dnsServer->stop();
            delete dnsServer;
            dnsServer = nullptr;
        }
        WiFi.softAPdisconnect(true);
        WiFi.mode(WIFI_STA);
    }
}

bool isConnected() { return WiFi.status() == WL_CONNECTED; }

bool isPortalActive() { return portalActive; }

String getSSID() { return WiFi.SSID(); }

void startPortal() {
    if (!portalActive) {
        startAPMode();
    }
}

// MARK: Internal helpers
bool setCredentials(const String& ssid, const String& password) {
    WiFi.disconnect();
    printFormatted("Connecting to new network: %s\n", ssid.c_str());
    WiFi.begin(ssid.c_str(), password.c_str());

    unsigned long start = millis();
    while (WiFi.status() != WL_CONNECTED && (millis() - start) < 20000) {
        delay(500);
        print(".");
    }
    println("");

    if (WiFi.status() == WL_CONNECTED) {
        connected = true;
        printFormatted("Connected successfully! IP: %s\n", WiFi.localIP().toString().c_str());
        if (config.sys.offlineMode) {
            config.sys.offlineMode = false;
            saveConfig(configFilePath);
            println("Deactivated Offline Mode because a Wi-Fi connection was established.");
        }
        return true;
    }

    println("Failed to connect to new network");
    return false;
}

void startScan() { WiFi.scanNetworks(true); }

String getScanResultsJson() {
    int n = WiFi.scanComplete();
    if (n <= 0) return "[]";

    String json = "[";
    for (int i = 0; i < n; i++) {
        if (i > 0) json += ",";
        json += "{\"ssid\":\"" + escapeJsonString(WiFi.SSID(i)) + "\",";
        json += "\"rssi\":" + String(WiFi.RSSI(i)) + ",";
        json +=
            "\"enc\":" + String(WiFi.encryptionType(i) != WIFI_AUTH_OPEN ? "true" : "false") + "}";
    }
    json += "]";
    WiFi.scanDelete();
    return json;
}

}  // namespace WiFiPortal
