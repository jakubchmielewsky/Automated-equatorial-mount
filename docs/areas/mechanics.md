# Mechanika

## Stan

- Na stanie: 2× silnik krokowy z przekładnią planetarną 17HS15-1584S-MG, przełożenie 50:1 (parametry elektryczne:
  [electronics.md](electronics.md#stan)).
- `hardware/cad/gearbox-plate.sc` (STEP: `hardware/export/step/gearbox-plate.step`): płytka 60×60×5 pod czoło
  przekładni MG17, otwór na czop Ø25,2, 4× Ø4,5 na okręgu Ø35 na osiach X/Y, narożniki R5. Parametry `L`, `T`, `D`,
  `pcd`, `dh`. Niedrukowana; pasowanie czopu do sprawdzenia próbnym wydrukiem.
- `hardware/cad/axis-module.sc` (STEP obu części: `hardware/export/step/axis-module.step`): moduł osi w układzie
  złożonym z paskiem (patrz „Otwarte decyzje”), obrys 103,2×70,4×139 mm, dwie części drukowane bez podpór:
  - `Head` (z = 0…38, drukowana górą do stołu): komora paska 18 mm, płyta 8 mm z gniazdem łożyska 608 od dołu
    (Ø22,05, kołnierz Ø18), gniazdo ZF17 Ø64,4 głębokości 12 mm, 8× Ø4,5 na okręgu Ø54 do śrub od spodu
    (**rozstaw zgadnięty, do potwierdzenia rysunkiem ZF17**), 4 słupki ze śrubami M3 z pogłębieniem od góry.
  - `Base` (z = −101…0, drukowana dnem komory do stołu): dno 5 mm z otworem na czop Ø25,2 i 4× Ø4,5 na okręgu Ø35
    (silnik na osi `C` = 40 mm od osi harmonica, wisi w dół), rowek 3,4×8 mm na śrubę rolki napinającej, piasta
    Ø30 z gniazdem drugiego 608 i otworem Ø10 na wałek, 4 piasty na wkładki M3 (Ø4,2, głęb. 10), otwarty spód.
  - Bryły `… ref` to uproszczone ZF17, przekładnia, silnik i koła pasowe do sprawdzania kolizji, nie do druku.
  - Parametry m.in. `C`, `W`, `T`, `Hc`, `Tt`, `hcol`, `hd`, `bd`, `gl`, `motl`, `hpcd`, `hbolt`; zmiana `C`
    sprawdzona (obudowa rośnie razem z rozstawem).
- `hardware/cad/mount-cube.sc` (STEP części do druku: `hardware/export/step/mount-cube.step`): kostka z
  wnętrzami obu napędów, 156×104,2×154 mm (X×Y×Z) + pokrywa 3 mm. Bryły `… ref` (ZF17 według rysunku, silniki z
  przekładniami, płytka) służą tylko do sprawdzania kolizji. Wszystkie etapy sprawdzone objętością z wyliczeń, kolizji
  między kostką, ZF17, silnikami, adapterem i płytką brak.
  - `Cube`: ściany 3 mm, R10 na krawędziach równoległych do Y, otwarta ściana −Y; druk na ścianie +Y (wewnętrzne
    płyty napędów pionowe, bez podpór; gniazda łożysk to wtedy poziome otwory).
  - Napęd RA (oś Z w (0, 0), wyjście ZF17 w dół do klina): gniazdo ZF17 Ø60,4×12 od spodu (`hd`), płyta 18 mm
    (`Tt` = `ad` + 8) z wgłębieniem Ø47,4×2,2 na kołnierz centrujący ZF17, komorą Ø32 na adapter wejścia (`ad`
    10 mm), gniazdem 608 (Ø22,05, kołnierz Ø18) i 8× Ø4,2 na wkładki M3 na okręgu `hpcd` Ø54 (śruby M3×25 przez
    otwory Ø3,5 ZF17 od strony wyjścia); komora paska 18 mm otwarta na −Y (montaż przez pokrywę), dno 5 mm z
    otworem Ø25,2 i 4× Ø4,5 na okręgu Ø35 pod przekładnię silnika w (0, `C`), rowek rolki napinającej, piasta Ø30 z
    drugim 608.
  - Napęd Dec (oś X w (`decY` −5, `decZ` 88), wyjście przez ścianę +X): to samo wzdłuż X, silnik nad osią.
  - Gwint przeciwwagi: blok przy ścianie −X na wysokości `cwZ` 17,5 mm (oś równoległa do Dec, y = `decY`), otwór
    Ø12,5 i szczelina od strony pokrywy na nakrętkę M12 (19 mm), pręt wkręcany z zewnątrz. Blok opiera się o dno,
    ścianę −X i blok napędu RA.
  - Elektronika: 4 słupki Ø8×6 z wkładkami M3 na ścianie −X pod płytkę 90×70 (otwory 3,5 mm od krawędzi, **do
    sprawdzenia na kupionej płytce**), płytka pionowo w z = 34…104.
  - Pokrywa `Lid` (−Y): 4 śruby M3 we wkładki w narożnikach kostki, wycięcia micro USB 12×9 i USB-C 14×8 oraz
    6 szczelin wentylacyjnych przy elektronice (położenie wycięć do dopasowania do płytki).
  - Hallotrony bazowania: otwory Ø6 w dnie (RA, promień `hr` 40 mm) i w ścianie +X (Dec, promień 40 mm).
  - `Dec plate`: tarcza Ø90×12 na wyjście ZF17 Dec, 8× Ø4,5 z pogłębieniem Ø8 na okręgu `opcd` Ø31 (M4×14 w
    gwinty M4▼8 wyjścia), czop Ø24,9×2 w gniazdo Ø25 H7 wyjścia, przylga Ø40, dalej podcięcie 1 mm (tarcza nie
    dotyka nieruchomego pierścienia ZF17 ani łbów jego śrub), środkowy otwór 3/8" z gniazdem na łeb od strony
    harmonica (śruba do kupnego zacisku Arca-Swiss), kołek z gniazdem na magnes Ø6×3 naprzeciw hallotronu.
  - `Input adapter` (drukować 2, docelowo toczony z aluminium): czop Ø15,9×5 w otwór Ø16 H7 wejścia ZF17, kołnierz
    Ø30×6 z 4× Ø3,4 i pogłębieniem Ø6×3 na okręgu Ø21 (śruby M3×8 w gwinty piasty), 4 otwory Ø4 na łby śrub
    montażowych piasty, otwór Ø8 ze ścięciem 0,5 mm pod spłaszczenie wałka (moment przez spłaszczenie, bez śruby
    dociskowej). Wałek pośredni Ø8 ze spłaszczeniem, ~44 mm (od czopu adaptera do dolnego 608).
  - Parametry m.in. `C`, `W`, `hd`, `ad`, `Tt`, `hpcd`, `hbolt`, `opcd`, `cubeX0`, `cubeX1`, `decY`, `decZ`, `cwZ`,
    `bw`, `bh`, `hr`.
- `hardware/cad/mount-wedge.sc` (STEP: `hardware/export/step/mount-wedge.step`): klin, trzy części, wszystkie
  ≤125 mm:
  - `Azimuth base`: tarcza Ø120×10 na statyw (gniazdo nakrętki 3/8" w czopie Ø30, nakrętka wkładana przed
    montażem), 2 wkładki M5 pod śruby blokady azymutu, występ pod śruby regulacji.
  - `Wedge`: płyta 125×110×10 obracana na czopie, 2 szczeliny blokady azymutu (±6°), 2 wkładki M5 pod śruby
    pchające występ (regulacja azymutu), 2 policzki z osią obrotu M8 i szczeliną blokady M6 (±6° wysokości),
    słupek pod śrubę regulacji wysokości.
  - `Cradle`: płyta 90×88×12 pod wyjście ZF17 RA (8× Ø4,5 z pogłębieniem od spodu na `opcd` Ø31, M4×14; czop
    Ø24,9×2, przylga Ø40, podcięcie 1 mm do Ø64 jak w `Dec plate`),
    uszy z osią obrotu, wspornik z nakrętką M8 (wsuwaną) i śrubą bez łba M8 opartą o słupek, kołek z magnesem
    pod hallotron RA. Drukować płytą do stołu, kołek z podporą albo wkleić.
  - Parametr `lat` (52°) obraca `Cradle` wokół osi obrotu; szczeliny i słupek są liczone dla 46–58°, kolizji brak
    przy 46°, 52° i 58° (sprawdzone sumą objętości).

## Następne kroki

- Kupić harmonic rozmiaru 17, 100:1. Kandydat: ZF17 (patrz „Research”, rysunek wymiarowy jest).
- Po dostawie ZF17 zmierzyć to, czego rysunek nie podaje (patrz „Fakty i pułapki”), i poprawić `Input adapter`.

## Otwarte decyzje

- **Układ napędu osi (rekomendacja: złożony z paskiem GT2, zamodelowany w `axis-module.sc`).** Silnik z planetarną
  ma ~92 mm długości, więc w układzie liniowym (silnik → planetarna → tuleja → ZF17) moduł to walec ~Ø70×135 mm,
  a nie kostka. W układzie złożonym silnik wisi obok osi, równolegle do niej, a moment przechodzi paskiem GT2 1:1
  w komorze pod harmonikiem, więc oba napędy mieszczą się w jednej kostce (patrz „Decyzje”). Luz i sprężystość paska
  działają na wejściu harmonica, więc na osi są dzielone przez 100. Koszt: pasek, 2 koła, wałek pośredni na dwóch
  łożyskach (fala ZF17 nie przeniesie naciągu paska), rolka napinająca. Dobór paska: koła 20T (średnica podziałowa
  12,73 mm), droga przy `C` = 40 mm 120 mm, pasek zamknięty 122 mm, luz 2 mm kasuje rolka (~6 mm ugięcia).

- **Miejsce na elektronikę (rekomendacja: jedna wnęka na płytkę 70×90 mm we wspólnym standardzie).** Wszystkie trzy
  etapy na tym samym obrysie i tych samych otworach montażowych: płytka uniwersalna 70×90 mm na wydrukowanej tacy
  (biurko), ta sama płytka z polutowanymi przewodami w obudowie, docelowo nakładka PCB 70×90 mm (mieści się w
  najtańszym progu do 100×100 mm) z tymi samymi otworami. Wnęka w kostce (obraca się w RA, patrz „Fakty i
  pułapki”): przewody silników, krańcówek i czujników nie przechodzą wtedy przez żaden obrót, a przez obrót RA
  idą tylko zasilanie 12 V i USB z zewnątrz, jak w AM5 (gniazda na ścianie kostki). Wstępna wnęka ~110×80×40 mm:
  płytka 90×70, kanał ~15 mm na
  złącza i przewody, wysokość od dystansów M3 ~5 mm, lutów ~3 mm, TMC2209 w gniazdach z radiatorem ~22 mm i zapas.
  Na ścianie wnęki: wycięcia na USB Nano i USB-C wyzwalacza PD, wentylacja nad radiatorami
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
- 2026-12-05: jedna kostka z dwoma prostopadłymi osiami, jak w fabrycznych montażach z harmonikami: wyjście ZF17 RA
  przykręcone do klina, wyjście ZF17 Dec do siodła. Oba napędy wbudowane w kostkę. Zastępuje wcześniejszą decyzję o
  module osi wsuwanym do korpusu; `axis-module.sc` zostaje jako stanowisko do testu jednej osi jako trackera.
- 2026-12-05: bez sprzęgła. Ochrona przed zakleszczeniem: krańcówki na obu osiach odcinające sterownik sprzętowo
  (pin EN TMC2209), czujnik położenia bazowego, limity programowe i geometria wykluczająca kolizje. Adapter na
  wyjściu harmonica ma zostawić miejsce na własne sprzęgło cierne (tarcza, podkładka PTFE lub cierna, sprężyny
  talerzowe, pokrętło), gdyby wzrosło obciążenie albo potrzebne było ręczne obracanie osi.
- 2026-12-05: części drukowane na Bambu Lab A1 mini z PETG.
- 2026-12-05: wałki pośrednie kupione (Ø8) i ucięte na wymiar.
- 2026-12-05: gwint M12 na pręt przeciwwagi w kostce (pręt stały względem kostki, po stronie przeciwnej do
  siodła, jak w AM5); równowaga w Dec przez przesuw ładunku w siodle.

## Specyfikacja

## Fakty i pułapki

- ZF17 według rysunku TONIFISHI (2026-12-05), strona wyjścia (łożysko krzyżowo-wałeczkowe, uszczelniacz 38×46×3):
  obrotowa piasta z 8× M4▼8 na Ø31, gniazdem Ø25 H7 i otworem Ø16 H7 (do tego 4× M2▼5,9 na Ø20,5, 7 otworów
  odciążających Ø4,5); nieruchomy pierścień z 8× Ø3,5 na wylot z pogłębieniem Ø6,5▼3,5 i 10× M3▼6 na Ø54. Strona
  wejścia: kołnierz centrujący Ø47 h7 wystający 2 mm, za nim piasta generatora fali wystająca 1,5 mm, z otworem
  Ø16 H7 oraz 4× M3 na wylot i 4× Ø3 (łby od środka, pogłębienie Ø5▼3) na Ø21. Obudowa Ø60 h7×22,5 mm (wcześniej
  odczytane Ø64 to błąd nieostrej grafiki). Rysunek nie podaje średnicy czoła piasty wejścia (w modelu przyjęte
  Ø26), długości gniazda Ø25 H7 na wyjściu ani tego, czy piasta wyjścia jest równo z pierścieniem (stąd podcięcia
  w tarczach); zmierzyć po dostawie.
- W kostce z wyjściem ZF17 RA na klinie nieruchome jest wyjście harmonica, a kostka (obudowa ZF17 RA, cały napęd
  Dec, elektronika) obraca się wokół osi RA. Prostopadłość osi wynika z geometrii jednej bryły. Cały ciężar kostki
  i ładunku przechodzi przez łożysko krzyżowo-wałeczkowe ZF17 RA (Mc 64 Nm, patrz „Research”). Przez obrót RA
  przechodzą tylko przewody z zewnątrz (zasilanie, USB); limity programowe RA ograniczają skręcenie kabla.

- Bambu Lab A1 mini: pole robocze 180×180×180 mm, bez obudowy. Kostka musi się zmieścić w jednym wydruku albo
  być dzielona.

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
  - Wymiary: rysunek TONIFISHI ZF17 (trzy widoki, 2026-12-05), odczyt w „Fakty i pułapki”.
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
