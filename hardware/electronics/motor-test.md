# Test jednego silnika

Arduino Nano + jeden TMC2209 (tryb standalone, bez UART) + 17HS15-1584S-MG. Firmware:
[firmware/src/main.cpp](../../firmware/src/main.cpp) (prędkość wpisywana w monitorze szeregowym, z rampą). Piny są tymczasowe,
docelowa mapa pinów jeszcze nie istnieje.

## Schemat

```
            USB (komputer)                 12 V (wyzwalacz PD / zasilacz 12 V ≥1 A)
                 │                                 +                 −
        ┌────────┴────────┐                        │                 │
        │  Arduino Nano   │                        ├──── C1 + ─┤├─ − ┤  100 µF ≥25 V
        │                 │                        │                 │
        │             D2 ─┼──────────┐             │                 │
        │             D3 ─┼────────┐ │             │                 │
        │             D4 ─┼──────┐ │ │   ┌─────────┴─────────────────┴┐
        │                 │      │ │ │   │ VM                 GND (VM) │
        │             5V ─┼──┐   │ │ │   │                            │
        │            GND ─┼┐ │   │ │ └───┤ STEP        2B ────────────┼──── BLU (B−)
        └─────────────────┘│ │   │ └─────┤ DIR         2A ────────────┼──── RED (B+)
                           │ │   └───────┤ EN          1A ────────────┼──── BLK (A+)
                           │ │           │             1B ────────────┼──── GRN (A−)
                           │ └───────────┤ VIO (VDD)                  │
                           └─────────────┤ GND (logika)               │
                                         │                            │
                                         │ MS1, MS2, PDN_UART, CLK:   │
                                         │ niepodłączone              │
                                         │         TMC2209            │
                                         └────────────────────────────┘
```

## Połączenia

| Od                      | Do                          | Uwagi                                                   |
| ----------------------- | --------------------------- | ------------------------------------------------------- |
| Nano D2                 | TMC2209 STEP                |                                                         |
| Nano D3                 | TMC2209 DIR                 |                                                         |
| Nano D4                 | TMC2209 EN                  | aktywne niskim; firmware trzyma HIGH do końca `setup()` |
| Nano 5V                 | TMC2209 VIO (VDD)           | zasilanie logiki sterownika                             |
| Nano GND                | TMC2209 GND (strona logiki) | wspólna masa ze stroną 12 V                             |
| +12 V                   | TMC2209 VM                  |                                                         |
| 12 V „−”                | TMC2209 GND (strona VM)     |                                                         |
| C1 100 µF ≥25 V         | VM ↔ GND, przy samym module | „+” (dłuższa nóżka) do VM, pasek „−” do GND             |
| BLK (A+) / GRN (A−)     | 1A / 1B                     | cewka A                                                 |
| RED (B+) / BLU (B−)     | 2A / 2B                     | cewka B                                                 |
| MS1, MS2, PDN_UART, CLK | —                           | wewnętrzne pull-downy: 1/8 kroku, wewnętrzny zegar      |

Kolejność pinów (EN, MS1, MS2, PDN_UART, …, STEP, DIR / VM, GND, 2B, 2A, 1A, 1B, VIO, GND) jest typowa dla
modułów w formacie StepStick, ale producenci ją zmieniają: łączyć według opisu na płytce konkretnego modułu.

Przy 1/8 kroku 1600 kroków to jeden obrót wału silnika (800 kroków/s = 30 obr./min, 16 000 kroków/s =
600 obr./min). Sterownik w trybie standalone startuje w StealthChop.

## Prąd (Vref)

Bez UART prąd ustawia potencjometr. Dla modułów z Rsense 0,11 Ω (napis R110 przy sterowniku, np. BTT, FYSETC):
I_RMS ≈ 0,71 × Vref. Na test ustawić Vref ≈ 1,0 V (~0,7 A RMS); docelowo ~0,8–1,0 A RMS przez UART
([electronics.md](../../docs/areas/electronics.md#fakty-i-pułapki)). Inne Rsense: przeliczyć wg dokumentacji modułu.

Vref mierzyć między metalowym środkiem potencjometru a GND, przy zasilonym VIO (i VM, jeśli moduł tego wymaga),
silnik odłączony; śrubokręt plastikowy lub izolowany.

## Kolejność uruchomienia

1. Wyzwalacz PD ustawić na 12 V i sprawdzić napięcie multimetrem przed podłączeniem do VM.
2. Złożyć wszystko bez zasilania; silnik podłączać i odłączać tylko przy wyłączonym VM.
3. Podłączyć USB (Nano + VIO), wgrać firmware (`pio run -t upload` w `firmware/`).
4. Ustawić Vref (silnik odłączony, VM wyłączone po pomiarze).
5. Podłączyć silnik, włączyć 12 V, uruchomić `pio device monitor`. Wpisać prędkość w krokach/s i Enter (np. `800`;
   ujemna = wstecz, `0` = stop); silnik rozpędza się i hamuje z rampą, monitor pokazuje bieżącą prędkość w obr./min.
   Test prędkości maksymalnej: zwiększać stopniowo (2000, 4000, 8000, 12 000, 16 000) i zanotować, przy której
   silnik zaczyna gubić kroki lub staje.
6. Po kilku minutach sprawdzić temperaturę radiatora i silnika.

Przewody silnika i 12 V lepiej wpiąć w listwę gniazd lub złącze śrubowe niż w płytkę stykową: styki płytki źle
znoszą ~1 A i luzują się, a przerwanie obwodu silnika przy włączonym VM może uszkodzić sterownik.
