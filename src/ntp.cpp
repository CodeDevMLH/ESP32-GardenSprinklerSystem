#include "ntp.h"

#include <esp_sntp.h>

#include "WebSerialUtils.h"

struct tm timeinfo;

static const char* NTP_BACKUP_SERVER = "pool.ntp.org";

static int lastSyncDay = -1;

// Callback for SNTP
void timeAvailableCb(struct timeval* t) {
    println("SNTP Client: Time successfully received from NTP server(s)!");
}

// MARK: NTP sync
bool syncTimeWithNTP() {
    if (WiFi.status() != WL_CONNECTED) {
        return false;
    }

    static bool ntpConfigured = false;

    // Only configure the SNTP client once and let LwIP handle all retries in the background
    if (!ntpConfigured) {
        sntp_set_time_sync_notification_cb(timeAvailableCb);

        static String s1, s2, s3;
        // The default fallback servers if none or not enough are provided
        String def1 = "pool.ntp.org";
        String def2 = "ptbtime1.ptb.de";
        String def3 = "time.nist.gov";

        s1 = def1;
        s2 = def2;
        s3 = def3;

        if (config.sys.ntpServer.length() > 0) {
            String servers = config.sys.ntpServer;
            servers.replace(" ", "");  // remove spaces
            int firstComma = servers.indexOf(',');
            if (firstComma != -1) {
                s1              = servers.substring(0, firstComma);
                int secondComma = servers.indexOf(',', firstComma + 1);
                if (secondComma != -1) {
                    s2 = servers.substring(firstComma + 1, secondComma);
                    s3 = servers.substring(secondComma + 1);
                } else {
                    s2 = servers.substring(firstComma + 1);
                }
            } else {
                s1 = servers;
            }
        }

        String tz = config.sys.timezone.length() > 0 ? config.sys.timezone
                                                     : String("CET-1CEST,M3.5.0/2,M10.5.0/3");

        println("SNTP Client: Starting NTP sync");
        configTzTime(tz.c_str(), s1.c_str(), s2.length() > 0 ? s2.c_str() : def2.c_str(),
                     s3.length() > 0 ? s3.c_str() : def3.c_str());

        ntpConfigured = true;
    }

    // Wait briefly. The ESP32 will continue retrying in the background automatically.
    if (getLocalTime(&timeinfo, 500)) {
        if (lastSyncDay == -1) println("Time successfully synchronized!");
        lastSyncDay = timeinfo.tm_wday;
        return true;
    }
    return false;
}

// MARK: update local time
bool updateLocaleTime() {
    // Pass 10ms to avoid blocking, but prevent millis() tick race conditions that cause random
    // false returns
    if (!getLocalTime(&timeinfo, 10)) {
        // Avoid spamming the log every loop iteration
        static unsigned long lastFail = 0;
        if (WiFi.status() == WL_CONNECTED && millis() - lastFail > 60000) {
            println("NTP sync failed - time not obtained");
            lastFail = millis();
        }
        return false;
    }

    if (lastSyncDay == -1) {
        println("Time successfully synchronized");
        lastSyncDay = timeinfo.tm_wday;
    }

    return true;
}

// MARK: Time accessors
bool isTimeToSync(int hour, int minute) {
    if (WiFi.status() != WL_CONNECTED) return false;

    static unsigned long lastNtpAttempt = 0;

    if (lastSyncDay == -1) {
        if (millis() - lastNtpAttempt > 60000) {
            lastNtpAttempt = millis();
            syncTimeWithNTP();
        }
        return true;
    }

    if (getLocalTime(&timeinfo, 0)) {
        if (lastSyncDay != timeinfo.tm_wday && timeinfo.tm_hour == hour &&
            timeinfo.tm_min == minute) {
            if (millis() - lastNtpAttempt > 60000) {
                lastNtpAttempt = millis();
                syncTimeWithNTP();
            }
            return true;
        }
    }
    return false;
}

int getCurrentTimeInt() {
    if (!getLocalTime(&timeinfo, 0)) return -1;
    return timeinfo.tm_hour * 100 + timeinfo.tm_min;
}

int getHour() {
    if (!getLocalTime(&timeinfo, 0)) return -1;
    return timeinfo.tm_hour;
}

int getMinute() {
    if (!getLocalTime(&timeinfo, 0)) return -1;
    return timeinfo.tm_min;
}

int getDayOfWeek() {
    if (!getLocalTime(&timeinfo, 0)) return -1;
    return timeinfo.tm_wday;  // 0=Sun, 1=Mon, ..., 6=Sat
}

int getDayIndex() {
    // Convert tm_wday (0=Sun) to config.days[] index (0=Mon, ..., 6=Sun)
    int wday = getDayOfWeek();
    if (wday < 0) return -1;
    return (wday == 0) ? 6 : (wday - 1);
}

String getDayNameShort() {
    if (!getLocalTime(&timeinfo, 0)) return "";
    char buffer[4];
    strftime(buffer, sizeof(buffer), "%a", &timeinfo);
    return String(buffer);
}

// MARK: Time calculations
int convertTimeToInt(const String& timeStr) {
    if (timeStr.length() < 5) return -1;
    int colonPos = timeStr.indexOf(':');
    if (colonPos < 0) return -1;
    int hour   = timeStr.substring(0, colonPos).toInt();
    int minute = timeStr.substring(colonPos + 1).toInt();
    return hour * 100 + minute;
}

int calculateTime(int time, int duration) {
    int hour   = time / 100;
    int minute = time % 100;
    minute += duration;
    while (minute >= 60) {
        hour++;
        minute -= 60;
    }
    hour = hour % 24;
    return hour * 100 + minute;
}

String convertTimeToString(int timeInt) {
    if (timeInt < 0) return "";
    char buffer[6];
    snprintf(buffer, sizeof(buffer), "%02d:%02d", timeInt / 100, timeInt % 100);
    return String(buffer);
}

void initTimezone() {
    String tz = config.sys.timezone.length() > 0 ? config.sys.timezone
                                                 : String("CET-1CEST,M3.5.0/2,M10.5.0/3");
    setenv("TZ", tz.c_str(), 1);
    tzset();
    println("SNTP Client: Timezone environment initialized: " + tz);
}

void setManualTime(uint32_t epochTime) {
    struct timeval tv;
    tv.tv_sec  = epochTime;
    tv.tv_usec = 0;
    settimeofday(&tv, NULL);

    initTimezone();
    updateLocaleTime();
    println("SNTP Client: Time manually synchronized via API!");
}