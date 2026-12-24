#ifndef WEBSERIALUTILS_H
#define WEBSERIALUTILS_H

#include <Arduino.h>

void println(const char* message);
void println(const String& message);
void println(const __FlashStringHelper* message);

void print(const char* message);
void print(const String& message);
void print(const __FlashStringHelper* message);

void printFormatted(const char* format, ...);

#endif  // WEBSERIALUTILS_H