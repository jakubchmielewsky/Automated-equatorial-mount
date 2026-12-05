# Firmware

## Stan

## Następne kroki

## Otwarte decyzje

## Decyzje

## Specyfikacja

## Fakty i pułapki

- Przy 5000:1 ([mechanics.md](mechanics.md#decyzje)) GoTo ~600 obr./min silnika to ~32 kHz kroków na oś przy 16
  mikrokrokach, za dużo dla Nano (AccelStepper ~4 kHz łącznie). Przy GoTo przełączać TMC2209 przez UART na 2–4
  mikrokroki (sterownik interpoluje do 256), przy śledzeniu wracać na ≥16 (~190 Hz).
- Napęd może zniszczyć mechanikę, zanim zgubi kroki, a StallGuard przy tak niskich obrotach działa słabo. Ograniczenie
  prądu nie wystarcza ([mechanics.md](mechanics.md#fakty-i-pułapki)); ochrona w firmware: programowe limity osi,
  krańcówki lub czujnik położenia bazowego, zatrzymanie przy utracie łączności z API.

## Research

## Źródła
