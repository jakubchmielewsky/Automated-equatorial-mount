# Status

## Cel

Montaż paralaktyczny z śledzeniem i GoTo do zdjęć M31 aparatem z obiektywem ([astronomy.md](areas/astronomy.md#decyzje)).
Napęd: posiadany silnik z przekładnią 50:1 + harmonic ZF17 100:1 ([mechanics.md](areas/mechanics.md#decyzje)).

## Najbliższa sesja

Części do druku są w `hardware/cad/mount-frame.sc` i `mount-wedge.sc`
([mechanics.md](areas/mechanics.md#stan)). Zostało:

1. Po dostawie ZF17 zmierzyć czoło piasty wejścia, gniazdo Ø25 H7 i płaskość wyjścia
   ([mechanics.md](areas/mechanics.md#fakty-i-pułapki)); model jest już na wymiarach z rysunku.
2. Wydruk próbny `test-fits.3mf` (gniazdo ZF17 Ø60,4 z wgłębieniem Ø47,4, gniazdo 608, wkładki M3, nakrętka
   M12): sprawdzić z łożyskiem, wkładkami i nakrętką od razu, z ZF17 po dostawie. Adapter wejścia na wałek
   sprawdzić na wydrukowanych z PETG. Czop Ø25 i nakrętka 3/8" jeszcze bez próbki.
3. Krańcówki i czujnik położenia bazowego (otwory na hallotrony usunięte z korpusu).
4. Elektronika: schemat, mapa pinów, układ płytki, wiązka; potem dopasować wycięcia w pokrywie.
5. Obliczenia: środek ciężkości, moment na łożysku RA, ugięcie ramy.
6. BOM z ilościami i linkami.

## Zakupy

- 2× ZF17 100:1 (wersja z wejściem Ø16 H7, do niej adapter `Input adapter`); 2026-12-09 jeszcze nie zamówione,
  a od niego zależy druk ramy i `Dec plate`.
- Powerbank z 12 V PD, płytka uniwersalna 70×90 mm,
  listwy gniazd żeńskich, krańcówki, hallotrony z magnesami.
- Na oś: pasek GT2 zamknięty 122 mm (6 mm), 2× koło GT2 20T otwór 8 mm, 2× łożysko 608ZZ, wałek Ø8 ze
  spłaszczeniem (D-cut; albo spiłować) ~44 mm, 4× M4×12 (przekładnia do sanek), 8× M3×25 i 8× wkładka M3
  (obudowa ZF17), 8× M4×14 (wyjście ZF17), 4× M3×8 (adapter), podkładka 8×12×1 pod koło; sanki: 4× M3×10 z
  podkładką i wkładką M3 do mocowania, śruba napinająca M3×16 z podkładką i wkładką M3 (RA 2, Dec 1).
- Korpus: wkładki M3 (14: 6 osłona w ramie, 4 pokrywa, 4 płytka), M3×8 (8: spód osłony, pokrywa), M3×10 (2: góra
  osłony), M3×6 (4: płytka), nakrętka M12 i pręt M12 z obciążnikiem, zacisk Arca-Swiss z otworem 3/8".
- Klin (odłożony): wkładki M5 (4), nakrętka 3/8", śruby M8 (2, oś obrotu) z nakrętkami, śruby M6 (2, blokada) z
  nakrętkami, śruba bez łba M8×50 z nakrętką, śruby M5 (4), 8× M4×14 (kołyska).
