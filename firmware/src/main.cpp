#include <Arduino.h>

#include "axis.h"
#include "commands.h"

constexpr uint8_t LED_PIN = LED_BUILTIN;

constexpr uint32_t BAUD_RATE = 115200;
constexpr uint32_t INTERVAL = 500;

unsigned long previousMillis = 0;
bool ledState = LOW;

void setup(){
  pinMode(LED_PIN, OUTPUT);

  Serial.begin(BAUD_RATE);
  axisBegin();
  Serial.println(F("Started working"));
}

void loop(){
  const unsigned long currentMillis = millis();

  if(currentMillis - previousMillis >= INTERVAL){
    previousMillis = currentMillis;
    ledState = !ledState;
    digitalWrite(LED_PIN, ledState);
  }

  readSerial();
}
