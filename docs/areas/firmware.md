# Firmware

## Stan

- `src/main.cpp`: test prędkości jednego silnika bez UART: STEP D2, DIR D3, EN D4. Kroki z przerwania Timer1
  (do 40 000 kroków/s), rampa 8000 kroków/s². Prędkość w krokach/s wpisywana w monitorze szeregowym (ujemna =
  wstecz, 0 = stop). Piny tymczasowe, do ustalenia w mapie pinów.

## Następne kroki

Plan nauki i implementacji firmware: autor pisze kod sam, Claude tłumaczy pojęcia i robi przegląd po każdym etapie
(bez gotowych rozwiązań, chyba że autor poprosi). Zakres: [rekomendacja niżej](#otwarte-decyzje). Obecny
`src/main.cpp` (test prędkości) to punkt odniesienia; nowy kod zaczyna się od pustego pliku. Każdy etap kończy się
testem na sprzęcie i kompilacją `pio run` bez ostrzeżeń.

0. **Podstawy Arduino i PlatformIO.** `setup()`/`loop()`, `pinMode`, `digitalWrite`, `Serial`, `millis()` zamiast
   `delay()`, typy o stałym rozmiarze (`uint8_t`, `int32_t`), `F()` dla tekstów (RAM 2 KB). Zadanie: dioda na D13
   miga co 500 ms bez `delay()`, a jednocześnie Nano odsyła każdy odebrany znak. Gotowe, gdy miganie nie zacina się
   przy pisaniu w monitorze.
1. **Parser komend.** Bufor linii, zakończenie `\n`, ochrona przed przepełnieniem, komendy w stylu `RATE 800`,
   `STOP`, `POS?`, odpowiedzi `OK …` / `ERR …`. Gotowe, gdy błędne, za długie i puste linie dają `ERR` i niczego nie
   psują.
2. **Kroki z przerwania, jedna oś.** Timer1 w trybie CTC ze stałą częstotliwością (~20 kHz), `ISR`, `volatile`,
   `ATOMIC_BLOCK`, zapis do portu (`PORTD`) zamiast `digitalWrite`. Akumulator fazy: co przerwanie
   `faza += prędkość`, krok przy przepełnieniu; prędkość ułamkowa w stałym przecinku. Gotowe, gdy po 60 s przy
   zadanej prędkości licznik kroków zgadza się z oczekiwanym co do kroku, także dla prędkości ułamkowej (np. 185,7).
3. **Pozycja i ruch z rampą.** Licznik pozycji `int32_t`, kierunek, ruch do pozycji z rampą trapezową (przyspieszanie,
   stała prędkość, hamowanie z wyliczeniem drogi hamowania). Gotowe, gdy po serii ruchów `GOTO 16000`, `GOTO -5000`,
   `GOTO 0` znacznik na wale wraca dokładnie na start.
4. **Dwie osie.** Struktura `Axis` z tym samym kodem dla RA i Dec, jedno przerwanie dla obu. Pomiar czasu przerwania
   (pin w stan wysoki na wejściu, niski na wyjściu, pomiar oscyloskopem lub licznikiem w pętli). Gotowe, gdy obie
   osie jednocześnie osiągają prędkość z testu jednego silnika ([Fakty i pułapki](#fakty-i-pułapki)), a przerwanie
   zajmuje < 30% czasu procesora.
5. **TMC2209 przez UART.** Podłączenie PDN_UART (TX przez 1 kΩ, RX bezpośrednio), `SoftwareSerial`, budowa datagramu
   z CRC według dokumentacji TMC2209, najpierw odczyt rejestru IOIN (wersja 0x21), potem zapis GCONF, CHOPCONF (MRES),
   IHOLD_IRUN, TPWMTHRS. Gotowe, gdy odczyt wersji działa dla obu adresów, a zmiana mikrokroków i prądu z komendy
   zmienia zachowanie silnika.
6. **Tryby pracy.** Stop, śledzenie (prędkość gwiazdowa w krokach/s osi), GoTo z przełączaniem mikrokroków na postoju
   i spójnym licznikiem pozycji, ruch ręczny. Gotowe, gdy po kilku przełączeniach GoTo ↔ śledzenie pozycja się nie
   rozjeżdża, a śledzenie przez godzinę daje liczbę kroków zgodną z wyliczoną.
7. **Bezpieczeństwo.** Programowe limity osi, odczyt krańcówek, heartbeat z API (brak przez kilka sekund → stop
   GoTo), watchdog AVR (`wdt_enable`), cykliczny odczyt DRV_STATUS i zatrzymanie przy błędzie. Gotowe, gdy
   odłączenie USB w trakcie GoTo, naciśnięcie krańcówki i odłączenie przewodu silnika (przy wyłączonym VM, potem
   włączenie) kończą się zatrzymaniem i komunikatem błędu.
8. **Protokół z API i konfiguracja z API.** Po ustaleniu formatu w [protocol.md](protocol.md): stan osi, wersja
   firmware, komenda konfiguracji. Po starcie Nano jest w stanie „nieskonfigurowany” i odrzuca komendy ruchu, dopóki
   API nie przyśle konfiguracji. Gotowe, gdy reset Nano w trakcie pracy kończy się zatrzymaniem, a API po ponownym
   połączeniu wysyła konfigurację i ruch znów działa.
9. **Później: korekty i PEC** ([astronomy.md](astronomy.md#otwarte-decyzje)), po zamontowaniu ZF17 i pomiarze błędu
   okresowego.

Opcjonalnie od etapu 1: logikę bez sprzętu (parser, rampa, akumulator fazy) testować na komputerze
(`pio test -e native`).

## Otwarte decyzje

- **Zakres firmware Nano (rekomendacja: Nano jako sterownik ruchu w krokach, astronomia w API).** Nano nie liczy
  współrzędnych ani czasu (2 KB RAM, wolne float); dostaje pozycje i prędkości w krokach od API. Funkcje:
  1. Generowanie kroków dla 2 osi z jednego przerwania o stałej częstotliwości (~20 kHz) z akumulatorem fazy na
     oś: ułamkowe prędkości śledzenia (np. ~186 kroków/s przy 1/16 i 5000:1) bez dryfu.
  2. Licznik pozycji osi (int32, w jednostkach najdrobniejszego mikrokroku), spójny przy zmianie MRES.
  3. Tryby osi: stop, śledzenie z zadaną prędkością (gwiazdowa, księżycowa, własna), ruch do pozycji z rampą
     trapezową (GoTo), ruch z prędkością (ręczny), parkowanie.
  4. Korekty: impuls korekcyjny (dodatkowa prędkość przez zadany czas) i zmiana prędkości śledzenia
     ([astronomy.md](astronomy.md#otwarte-decyzje)); PEC: tabela korekt od kąta generatora fali wgrywana z API do
     RAM po każdym połączeniu.
  5. TMC2209 przez UART: mikrokroki (1/4 GoTo, ≥1/16 śledzenie), IRUN/IHOLD, TPWMTHRS, cykliczny odczyt
     DRV_STATUS (przegrzanie, zwarcie, przerwa w cewce).
  6. Bezpieczeństwo: krańcówki (sprzętowo na EN, odczyt w firmware), programowe limity osi, bazowanie na
     hallotronie, zatrzymanie GoTo przy braku heartbeatu z API, watchdog AVR, zatrzymanie awaryjne.
  7. Protokół: komendy z potwierdzeniem, odczyt stanu (pozycje, prędkości, tryb, błędy), wersja firmware
     ([protocol.md](protocol.md)).
  8. Konfiguracja tylko w API (kroki na obrót osi, limity, kierunki, prądy), wysyłana do RAM Nano po każdym
     połączeniu; Nano po starcie nie rusza osiami do czasu konfiguracji. Krańcówki działają sprzętowo niezależnie
     od niej.

  Opcjonalnie: kompensacja luzu przekładni planetarnej przy zmianie kierunku Dec (luz ~1° na jej wyjściu to ~36″ na
  osi, do zmierzenia). Poza Nano: transformacje współrzędnych, czas, katalog, plate solving, meridian flip, uczenie
  PEC.

## Decyzje

## Specyfikacja

## Fakty i pułapki

- 2026-12-13, test jednego silnika (bez obciążenia, 12 V, 1/8 kroku, Vref ~1,0 V ≈ 0,7 A RMS, StealthChop, rampa
  8000 kroków/s²): działa do 8000 kroków/s (300 obr./min silnika, ~0,36°/s na wyjściu przy 5000:1), wyżej staje.
  Szacunek: przy ~300 obr./min siła przeciwelektromotoryczna i indukcyjność 3,2 mH zjadają większość z 12 V.
- Przy 5000:1 ([mechanics.md](mechanics.md#decyzje)) GoTo ~600 obr./min silnika to ~32 kHz kroków na oś przy 16
  mikrokrokach, za dużo dla Nano (AccelStepper ~4 kHz łącznie). Przy GoTo przełączać TMC2209 przez UART na 2–4
  mikrokroki (sterownik interpoluje do 256), przy śledzeniu wracać na ≥16 (~190 Hz).
- Napęd może zniszczyć mechanikę, zanim zgubi kroki, a StallGuard przy tak niskich obrotach działa słabo. Ograniczenie
  prądu nie wystarcza ([mechanics.md](mechanics.md#fakty-i-pułapki)); ochrona w firmware: programowe limity osi,
  krańcówki lub czujnik położenia bazowego, zatrzymanie przy utracie łączności z API.

## Research

## Źródła

- [Arduino Language Reference](https://docs.arduino.cc/language-reference/)
- [PlatformIO: dokumentacja](https://docs.platformio.org/)
- [ATmega328P: strona produktu i dokumentacja (Timer1, przerwania)](https://www.microchip.com/en-us/product/ATmega328P)
- [avr-libc: podręcznik (`util/atomic.h`, `avr/wdt.h`)](https://www.nongnu.org/avr-libc/user-manual/)
- [TMC2209: strona produktu i dokumentacja (UART, rejestry)](https://www.analog.com/en/products/tmc2209.html)
