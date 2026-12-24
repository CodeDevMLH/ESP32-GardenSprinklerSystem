#include "WebSerialUtils.h"
#include <ESPAsyncWebServer.h>

extern AsyncEventSource sse;

// send output to both Serial and the WebSerial SSE endpoint with newline
void println(const char* message) {
    if (message == nullptr) {
        Serial.println();
        sse.send("", "log");
        return;
    }

    Serial.println(message);
    sse.send(message, "log");
}

void println(const String& message) {
    println(message.c_str());
}

void println(const __FlashStringHelper* message) {
    Serial.println(message);
    String msg(message);
    sse.send(msg.c_str(), "log");
}

// send output to both Serial and the WebSerial SSE endpoint
void print(const char* message) {
    if (message == nullptr) {
        return;
    }

    Serial.print(message);
    sse.send(message, "log");
}

void print(const String& message) {
    print(message.c_str());
}

void print(const __FlashStringHelper* message) {
    Serial.print(message);
    String msg(message);
    sse.send(msg.c_str(), "log");
}

// send formatted output to both Serial and the WebSerial SSE endpoint
void printFormatted(const char* format, ...) {
    char buffer[256];
    va_list args;
    va_start(args, format);
    vsnprintf(buffer, sizeof(buffer), format, args);
    va_end(args);
    
    Serial.print(buffer);
    sse.send(buffer, "log");
}