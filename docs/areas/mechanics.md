# Mechanika

## Stan

- Na stanie: 2× silnik krokowy z przekładnią planetarną 17HS15-1584S-MG, przełożenie 50:1 (parametry elektryczne:
  [electronics.md](electronics.md#stan)).
- `hardware/cad/gearbox-plate.sc` (STEP: `hardware/export/step/gearbox-plate.step`): płytka 60×60×5 pod czoło
  przekładni MG17, otwór na czop Ø25,2, 4× Ø4,5 na okręgu Ø35 na osiach X/Y, narożniki R5. Parametry `L`, `T`, `D`,
  `pcd`, `dh`. Niedrukowana; pasowanie czopu do sprawdzenia próbnym wydrukiem.

## Następne kroki

- Kupić harmonic rozmiaru 17, 100:1. Kandydat: ZF17 (patrz „Research”); przed zakupem potwierdzić u sprzedawcy
  otwór wejściowy, moment i rysunek.
- Zaprojektować adapter przekładnia planetarna → harmonic, gdy będzie rysunek harmonica.

## Otwarte decyzje

- **Miejsce na elektronikę (rekomendacja: jedna wnęka na płytkę 70×90 mm we wspólnym standardzie).** Wszystkie trzy
  etapy na tym samym obrysie i tych samych otworach montażowych: płytka uniwersalna 70×90 mm na wydrukowanej tacy
  (biurko), ta sama płytka z polutowanymi przewodami w obudowie, docelowo nakładka PCB 70×90 mm (mieści się w
  najtańszym progu do 100×100 mm) z tymi samymi otworami. Wnęka w części nieruchomej (obudowa RA albo podstawa),
  żeby kable zasilania i USB nie obracały się z osią; do modułu Dec jeden przewód wielożyłowy (silnik, krańcówki,
  czujnik bazowy) z zapasem na pętlę przy obrocie RA. Wstępna wnęka ~110×80×40 mm: płytka 90×70, kanał ~15 mm na
  złącza i przewody, wysokość od dystansów M3 ~5 mm, lutów ~3 mm, TMC2209 w gniazdach z radiatorem ~22 mm i zapas.
  Na ścianie wnęki: wycięcia na USB Nano i USB-C wyzwalacza PD, złącze przewodu Dec, wentylacja nad radiatorami
  (2 × ~1 W). Elektronika z dala od silników (silniki grzeją się do kilkudziesięciu °C, PETG mięknie ~80 °C).
  Wysokość po pomiarach ([electronics.md](electronics.md#stan)): moduły w gniazdach żeńskich 8,5 mm + listwa
  2,5 mm, TMC2209 z radiatorem ~24 mm nad płytką, Nano ~17 mm; z dystansem 5 mm, płytką 1,6 mm i zapasem 40 mm
  wewnątrz wystarcza. Nano i wyzwalacz PD przy krawędzi płytki od strony ściany, gniazdami do wycięć; wycięcia
  na wtyki z obudową (micro USB ~11×8 mm, USB-C ~13×7 mm) albo ściana ≤2 mm w tym miejscu.

## Decyzje

- 2026-12-05: napęd osi to posiadany silnik z przekładnią planetarną 50:1 + harmonic 100:1 (łącznie 5000:1). Powód:
  maksymalna precyzja; wolne GoTo (~0,7°/s) świadomie zaakceptowane.
- 2026-12-05: harmonic rozmiaru 17. Wymagania: komplet w obudowie z łożyskiem krzyżowo-wałeczkowym na wyjściu,
  wejście przyjmujące wałek Ø8 z wpustem 3 mm (wyjście przekładni) lub tuleja redukcyjna.
- 2026-12-05: budżet na harmonic do 500 zł za sztukę z dostawą (potrzebne 2 sztuki).
- 2026-12-05: układ osi to wspólny moduł osi (silnik, planetarna, adapter, harmonic) zrobiony dwa razy i wsuwany do
  jednego korpusu, który trzyma osie pod kątem 90°. Kolejność: najpierw moduł i test jednej osi jako trackera, potem
  korpus. Powód: jeden projekt na obie osie, wczesny test, a sztywność i prostopadłość osi z korpusu.
- 2026-12-05: bez sprzęgła. Ochrona przed zakleszczeniem: krańcówki na obu osiach odcinające sterownik sprzętowo
  (pin EN TMC2209), czujnik położenia bazowego, limity programowe i geometria wykluczająca kolizje. Adapter na
  wyjściu harmonica ma zostawić miejsce na własne sprzęgło cierne (tarcza, podkładka PTFE lub cierna, sprężyny
  talerzowe, pokrętło), gdyby wzrosło obciążenie albo potrzebne było ręczne obracanie osi.
- 2026-12-05: części drukowane na Bambu Lab A1 mini z PETG.

## Specyfikacja

## Fakty i pułapki

- W montażu paralaktycznym obudowa RA jest nieruchoma (na podstawie), a moduł Dec obraca się na wyjściu harmonica RA.
  „Korpus” z decyzji o układzie osi to więc dwie części połączone kołnierzem wyjściowym ZF17 RA; prostopadłość osi
  wyznacza część Dec przykręcona do tego kołnierza. Wszystko, co jest w części Dec, wymaga kabli przechodzących
  przez obrót RA.

- Bambu Lab A1 mini: pole robocze 180×180×180 mm, bez obudowy. Korpus i moduł osi muszą się zmieścić w jednym wydruku
  albo być dzielone.

- Przekładnia 17HS15-1584S-MG (karta katalogowa): wałek Ø8 z wpustem 3×3×14, długość wałka 21,5 mm, obudowa □42.
  Wersja 50:1: luz bez obciążenia ≤50′, maks. dopuszczalny moment 10 Nm, chwilowy 20 Nm, maks. obciążenie wałka
  osiowe 80 N, promieniowe 260 N.
- Czoło przekładni MG17 (z modelu STEP MG17-G100, ta sama obudowa co 50:1, długość 51 mm; zgodne z kartą
  katalogową): czop Ø25, wysokość 2 mm; 4× M4 (otwór Ø3,3, gwint ▼8) na okręgu **Ø35**, na osiach X/Y, czyli równolegle
  do boków silnika, obrócone o 45° względem jego otworów M3. Pomiędzy nimi 8 pogłębień Ø6 na okręgu Ø36 na łby śrub
  M3 mocujących przekładnię do silnika; płytka montażowa musi je zostawić (płaska powierzchnia na nich nie
  przeszkadza).
- Przy 5000:1 teoretyczny moment na osi (0,36 Nm × 5000 × sprawność) to ponad 1000 Nm, więcej niż wytrzyma harmonic.
  Przy zakleszczeniu najpierw pęknie mechanika, a nie zgubi kroki silnik. Ochrona:
  [firmware.md](firmware.md#fakty-i-pułapki).
- Ograniczenie prądu silnika nie chroni harmonica ZF17: szczytowe 37 Nm na wyjściu to przy sprawnościach ≥50% (harmonic)
  i 90% (planetarna) około 1,6 Ncm na wale silnika, czyli ~5% jego momentu trzymającego. Moment potrzebny do pracy
  to głównie tarcie po stronie wejścia (opór harmonica i planetarnej, rosnący na zimnie), a nie obciążenie, więc
  prąd, który pewnie obraca oś zimą, nie ogranicza bezpiecznie momentu na wyjściu. Ochrona musi być sprzętowa,
  mechaniczna lub programowa.

## Research

- 2026-12-05, przełożenie całkowite przy 50:1 planetarnej (200 kroków/obr., 16 mikrokroków, GoTo przy ~600 obr./min
  silnika):

  | Harmonic | Razem  | Rozdzielczość | Silnik przy śledzeniu  | GoTo    | Luz planetarnej na osi |
  | -------- | ------ | ------------- | ---------------------- | ------- | ---------------------- |
  | 100:1    | 5000:1 | ~0,08″        | ~3,5 obr./min, ~190 Hz | ~0,7°/s | ~30″                   |
  | 50:1     | 2500:1 | ~0,16″        | ~1,7 obr./min, ~90 Hz  | ~1,4°/s | ~60″                   |

  Luz przeszkadza głównie w Dec (zmiany kierunku przy guidingu); w RA śledzenie idzie w jedną stronę.

- 2026-12-05, kandydat na harmonic: ZF17 100:1 z AliExpress, ~428 zł
  ([oferta](https://pl.aliexpress.com/item/1005013568438389.html)); dane z grafik w ofercie (rysunek „ZF17-XXX-16轴”):
  - Momenty dla 100:1: znamionowy 16 Nm (przy 2000 obr./min na wejściu), szczytowy start/stop 37 Nm, średni
    dopuszczalny 27 Nm, chwilowy maks. 71 Nm. Luz ≤20″. Maks. prędkość wejścia 7300 obr./min. Sprawność ≥50%.
  - Łożysko krzyżowo-wałeczkowe: średnica podziałowa 42,5 mm, offset R 9,9 mm, nośność dynamiczna 5,29 kN, statyczna
    7,55 kN, dopuszczalny statyczny moment wywracający Mc 64 Nm, sztywność momentowa 7,75×10⁴ Nm/rad, dopuszczalne
    obciążenie osiowe 1,13 kN, promieniowe 758 N. Warunek: Fr·(Lr+R) + Fa·La ≤ Mc.
  - Wymiary (rysunek nieostry, przed projektem potwierdzić u sprzedawcy, najlepiej STEP): długość 22,5 mm, średnice
    zewnętrzne Ø64 i Ø60 h7, **wejście drążone Ø16 H7** (wałek przekładni Ø8 wymaga tulei z wpustem albo innego
    otworu na zamówienie), na kołnierzach m.in. 8× M4▼8, 8× Ø3,5 z pogłębieniem Ø6,5▼3,5, 10× M3▼6.
  - Opór bez obciążenia rośnie na zimnie (wykres przy 500 obr./min na wejściu: kilka–kilkanaście cNm przy −10 °C).
    Po przeliczeniu przez przekładnię planetarną to setne części Ncm na wale silnika, czyli pomijalne.
  - W tej samej ofercie ZF20 (100:1: 28 Nm znamionowo, 57 Nm szczytowo, ≤20″, łożysko Mc 91 Nm), poza budżetem.
- 2026-12-05, obciążenie dla aparatu z obiektywem ([astronomy.md](astronomy.md#decyzje)), wartości przybliżone:
  korpus 0,4–0,65 kg, obiektyw 135–300 mm 0,45–1,2 kg, głowica i szyna ~0,4 kg, opcjonalnie lunetka z kamerą do
  guidingu ~0,3 kg; razem ~1,5–3 kg. Dla ZF17: niewyważone 3 kg na ramieniu 10 cm to ~2,9 Nm (znamionowo 16 Nm),
  moment wywracający przy 3 kg na 15 cm od łożyska to ~4,4 Nm (Mc 64 Nm). Zapas jest duży, więc przeciwwaga i
  wyważanie mogą być opcjonalne.

## Źródła

- [Oferta ZF17 (AliExpress)](https://pl.aliexpress.com/item/1005013568438389.html)
- [Honpine FHG-IV-17](https://www.directindustry.com/prod/suzhou-honpine-precision-industry-co-ltd/product-4614476-2816097.html)
- [Honpine FHD-17](https://www.directindustry.com/prod/suzhou-honpine-precision-industry-co-ltd/product-4614476-2816089.html)
- [Model STEP MG17-G100 (PartCAD)](https://github.com/partcad/partcad-electromechanics-stepperonline)
- [StepperOnline MG17-G50](https://www.omc-stepperonline.com/mg-series-planetary-gearbox-gear-ratio-50-1-backlash-45arc-min-for-nema-17-stepper-motor-mg17-g50)
