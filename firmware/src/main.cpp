#include <Arduino.h>


constexpr uint8_t LED_PIN = LED_BUILTIN;

constexpr uint32_t BAUD_RATE = 115200;
constexpr uint32_t INTERVAL = 500;

int previousMillis = 0;
bool ledState= LOW;


void setup(){
  pinMode(LED_PIN, OUTPUT);

  Serial.begin(BAUD_RATE);
  Serial.println(F("Started working"));

}

void loop(){
  const unsigned long int currentMillis = millis();

  if(currentMillis - previousMillis >= INTERVAL){
    previousMillis=currentMillis;
    ledState= !ledState;
    digitalWrite(LED_PIN, ledState);
  }

  if(Serial.available()){
    Serial.write(Serial.read());
  }
}

