#include "commands.h"

#include <Arduino.h>

namespace {

constexpr uint8_t LINE_SIZE = 32;
constexpr int32_t MAX_RATE = 40000;

char line[LINE_SIZE];
uint8_t lineLength = 0;
bool lineOverflow = false;

int32_t rate = 0;
int32_t position = 0;

bool parseInt32(const char *text, int32_t minValue, int32_t maxValue, int32_t &out){
  if(text == nullptr){
    return false;
  }
  char *end;
  long value = strtol(text, &end, 10);
  if(end == text || *end != '\0' || value < minValue || value > maxValue){
    return false;
  }
  out = value;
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
    if(extra != nullptr || !parseInt32(arg, -MAX_RATE, MAX_RATE, rate)){
      Serial.println(F("ERR ARG"));
      return;
    }
    Serial.println(F("OK"));
  } else if(strcasecmp_P(word, PSTR("STOP")) == 0){
    if(arg != nullptr){
      Serial.println(F("ERR ARG"));
      return;
    }
    rate = 0;
    Serial.println(F("OK"));
  } else if(strcasecmp_P(word, PSTR("POS?")) == 0){
    if(arg != nullptr){
      Serial.println(F("ERR ARG"));
      return;
    }
    Serial.print(F("OK "));
    Serial.println(position);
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
