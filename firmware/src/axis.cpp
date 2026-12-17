#include "axis.h"
#include "Arduino.h"
#include <util/atomic.h>

volatile uint32_t ticks=0;
volatile int32_t position = 0;
volatile bool forward = true;

constexpr uint8_t STEP_BIT = _BV(PD2);
constexpr uint8_t DIR_BIT = _BV(PD3);
constexpr uint8_t EN_BIT = _BV(PD4);

// Starting at half a step rounds the step count to the nearest instead of down.
volatile uint32_t acumulator = 1UL << 31;
constexpr uint64_t PHASE_PER_STEP = 1ULL << 32;
constexpr uint32_t TICK_RATE_MILLIHZ = 20000000UL;

volatile uint32_t increment = 0;

void axisBegin(){
    // TMC2209 EN is active low: driver enabled from start.
    PORTD &= ~(STEP_BIT | DIR_BIT | EN_BIT);
    DDRD |= STEP_BIT | DIR_BIT | EN_BIT;

    TCCR1A = 0;
    TCCR1B = 0;

    TCNT1 = 0;
    OCR1A = 99;

     TCCR1B |=_BV(WGM12);
     TCCR1B |=_BV(CS11);

     TIMSK1 |=_BV(OCIE1A) ;
}

ISR(TIMER1_COMPA_vect) {
    uint32_t oldAcumulator = acumulator;
    ticks++;
    acumulator += increment;

    if(acumulator< oldAcumulator){
        PORTD |= STEP_BIT;
        position += forward ? 1 : -1;
        PORTD &= ~STEP_BIT;
    }


}

// avr-gcc double is 32-bit: float cannot hold the increment exactly, so the math stays in integers.
void setAxisRate(int32_t milliStepsPerSecond){
    const bool newForward = milliStepsPerSecond >= 0;
    const uint32_t magnitude = newForward ? milliStepsPerSecond : -milliStepsPerSecond;
    const uint32_t newIncrement =
        (magnitude * PHASE_PER_STEP + TICK_RATE_MILLIHZ / 2) / TICK_RATE_MILLIHZ;
    ATOMIC_BLOCK(ATOMIC_RESTORESTATE){
        increment = newIncrement;
        forward = newForward;
        if(newForward){
            PORTD &= ~DIR_BIT;
        } else {
            PORTD |= DIR_BIT;
        }
    }
}

int32_t axisGetPosition(){
    ATOMIC_BLOCK(ATOMIC_RESTORESTATE){
        return position;
    }
    return 0;
}