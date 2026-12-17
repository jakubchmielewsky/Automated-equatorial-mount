#include "commands.h"

#include <Arduino.h>

#include "axis.h"

namespace {

constexpr uint8_t LINE_SIZE = 32;

char line[LINE_SIZE];
uint8_t lineLength = 0;
bool lineOverflow = false;
// Parses "185.7" as 185700; at most 3 fractional digits.
bool parseMilli(const char *text, int32_t maxValue, int32_t &out){
  if(text == nullptr){
    return false;
  }
  const bool negative = *text == '-';
  if(negative || *text == '+'){
    text++;
  }

  int32_t whole = 0;
  uint8_t digits = 0;
  while(isdigit(*text)){
    whole = whole * 10 + (*text++ - '0');
    if(++digits > 5){
      return false;
    }
  }

  int32_t fraction = 0;
  uint8_t fractionDigits = 0;
  if(*text == '.'){
    text++;
    while(isdigit(*text)){
      if(++fractionDigits > 3){
        return false;
      }
      fraction = fraction * 10 + (*text++ - '0');
    }
  }
  if(digits + fractionDigits == 0 || *text != '\0'){
    return false;
  }
  for(uint8_t i = fractionDigits; i < 3; i++){
    fraction *= 10;
  }

  const int32_t value = whole * 1000 + fraction;
  if(value > maxValue){
    return false;
  }
  out = negative ? -value : value;
  return true;
}

void parseCommand(char *command){
  char *word = strtok(command, " ");
  if(word == nullptr){
    Serial.println(F("ERR EMPTY"));
    return;
  }
  char *arg = strtok(nullptr, " ");
  char *extra = strtok(nullptr, " ");

  if(strcasecmp_P(word, PSTR("RATE")) == 0){
    int32_t milliRate;
    if(extra != nullptr || !parseMilli(arg, MAX_MILLI_STEPS_PER_SECOND, milliRate)){
      Serial.println(F("ERR ARG"));
      return;
    }
    setAxisRate(milliRate);
    Serial.println(F("OK"));
  } else if(strcasecmp_P(word, PSTR("STOP")) == 0){
    if(arg != nullptr){
      Serial.println(F("ERR ARG"));
      return;
    }
    setAxisRate(0);
    Serial.println(F("OK"));
  } else if(strcasecmp_P(word, PSTR("POS?")) == 0){
    if(arg != nullptr){
      Serial.println(F("ERR ARG"));
      return;
    }
    Serial.print(F("OK "));
    Serial.println(axisGetPosition());
  } else {
    Serial.println(F("ERR UNKNOWN"));
  }
}

}

void readSerial(){
  while(Serial.available()){
    const char c = Serial.read();

    if(c == '\r'){
      continue;
    }

    if(c == '\n'){
      if(lineOverflow){
        Serial.println(F("ERR TOO_LONG"));
      } else {
        line[lineLength] = '\0';
        parseCommand(line);
      }
      lineLength = 0;
      lineOverflow = false;
      continue;
    }

    if(lineLength < LINE_SIZE - 1){
      line[lineLength++] = c;
    } else {
      lineOverflow = true;
    }
  }
}
