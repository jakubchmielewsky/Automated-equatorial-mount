#pragma once
#include <stdint.h>

void axisBegin();
constexpr int32_t MAX_MILLI_STEPS_PER_SECOND = 19999999;

void setAxisRate(int32_t milliStepsPerSecond);
int32_t axisGetPosition();