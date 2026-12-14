# Elektronika

## Stan

- Na stanie: Arduino Nano (klon, zwykle CH340), sterowniki TMC2209, kondensator elektrolityczny 50 V 10 µF,
  zestaw rezystorów, baterie 4× AA, płytka stykowa. Brak zasilacza silników; Nano do testów zasilane z USB.
- Zmierzone (2026-12-05): Nano 41×16 mm, gniazdo micro USB, piny wystają 8 mm pod płytkę, plastikowa listwa pinów
  2,5 mm. TMC2209 z radiatorem 13 mm wysokości (bez pinów).
- Silniki 17HS15-1584S-MG (mechanika: [mechanics.md](mechanics.md#stan)): krok 1,8°, prąd znamionowy 2 A, moment
  trzymający 36 Ncm, rezystancja fazy 1,65 Ω, indukcyjność 3,2 mH. Przewody: BLK = A+, GRN = A−, RED = B+,
  BLU = B−.
- 2026-12-09: dotarły kondensatory 100 µF ≥25 V.
- Na stanie: wyzwalacz PD na CH224K z przyciskiem (patrz „Decyzje”).
- Posiadany powerbank nie daje 15 V w PD (sprawdzone 2026-12-13); 12 V działa.
- 2026-12-12: schemat testu jednego silnika (Nano + TMC2209 standalone, bez UART):
  `hardware/electronics/motor-test.md`.

## Następne kroki

- Krańcówki na obu osiach podłączone sprzętowo do pinu EN TMC2209 i czujnik położenia bazowego (np. hallotron z
  magnesem); powód: [mechanics.md](mechanics.md#decyzje).

## Otwarte decyzje

## Decyzje

- 2026-12-05: silniki zasilane 12 V z powerbanku USB-C PD przez moduł wyzwalacza PD (przy stole: ładowarka USB-C PD).
  Nano zasilane 5 V z USB komputera, na którym działa API (i tak potrzebne do komunikacji szeregowej); wspólna masa
  ze stroną 12 V. Pobór silników: przy ~1 A RMS na silnik straty w cewkach ~3,3 W na silnik (2 × 1² × 1,65 Ω), razem
  z driverami ~10 W, czyli ~1 A z 12 V; źródło 2–3 A daje zapas. Powerbank musi wspierać 12 V w PD (9 V też zadziała z
  TMC2209).
- 2026-12-05: wyzwalacz PD: DUOBAGMA EB1149 (USB-C, PD 3.0/2.0, QC 3.0/2.0), napięcie wybierane przełącznikiem DIP
  (5/9/12/15/20 V), wyjście na złączu śrubowym, do 100 W, wymiary 25,7×11 mm. Ustawić 12 V przełącznikiem przed
  pierwszym podłączeniem sterowników.
- 2026-12-13: wyzwalacz PD: posiadany moduł „PD TRIGGER” na CH224K (zastępuje planowany DUOBAGMA EB1149). USB-C,
  napięcie 5/9/12/15/20 V wybierane przyciskiem (kolejne naciśnięcia, dioda przy wybranym napięciu), wyjście na
  złączu śrubowym, do 100 W (20 V × 5 A z kablem z e-markerem; przy 12 V PD daje najwyżej 3 A = 36 W, wystarcza).
  Wymiary do zmierzenia (wnęka w korpusie, [mechanics.md](mechanics.md)).

## Specyfikacja

## Fakty i pułapki

- Wyzwalacz PD z przyciskiem przechodzi przy przełączaniu przez kolejne napięcia, aż do 20 V: ustawiać bez
  podłączonego sterownika i sprawdzić multimetrem. Sprawdzić też, czy po odłączeniu zasilania pamięta ustawienie.
  12 V jest w PD 3.0 opcjonalne; źródło bez 12 V da inne napięcie (dioda i multimetr pokażą które). 15 V też
  działa (VM TMC2209 do 29 V, C1 ≥25 V); 20 V zostawia za mały zapas na C1.
- Najpierw podłączyć USB-C do wyzwalacza, potem sterownik; moduł startuje z 5 V i przeskakuje na wynegocjowane
  napięcie, skok wygładza C1 przy VM.
- Gniazda micro USB w klonach Nano łatwo się wyrywają z płytki. Kabel USB w obudowie przytrzymać opaską lub
  drukowanym zaciskiem, żeby nie ciągnął za gniazdo.

- Wiele powerbanków przy kilku używanych portach naraz schodzi na 5 V na wszystkich wyjściach. Jeśli z jednego
  powerbanku ma iść 12 V PD i 5 V (np. dla Raspberry Pi), sprawdzić to na konkretnym modelu; inaczej jedno wejście
  12 V i przetwornica 12→5 V.

- 4× AA (6 V, pod obciążeniem ~4,8 V) nie nadaje się do silników: TMC2209 wymaga VM ≥4,75 V, więc przy spadku
  napięcia sterownik się resetuje, a baterie AA nie dają potrzebnego prądu.
- Nie podłączać ani nie odłączać silnika przy włączonym VM: przepięcie uszkadza TMC2209.
- Nano zasilane z USB i sterowniki zasilane z osobnego źródła muszą mieć wspólną masę. VIO sterownika z 5 V Nano.

- TMC2209 bez kondensatora ≥47 µF przy VM łatwo spalić skokami napięcia z silnika; 10 µF to za mało.
- TMC2209 daje w praktyce ~1,2–1,7 A RMS (z radiatorem), mniej niż 2 A znamionowe silnika. Śledzenie potrzebuje
  małego momentu: start od ~0,8–1,0 A RMS ustawionych przez UART.
- UART: rezystor 1 kΩ między TX Nano a PDN_UART; dwa sterowniki na jednej linii przy różnych adresach (MS1/MS2).
- Cewka A (BLK/GRN) do jednej pary wyjść sterownika, cewka B (RED/BLU) do drugiej; zamiana przewodów w parze
  odwraca tylko kierunek.

## Research

## Źródła
