# Status

## Cel

Montaż paralaktyczny z śledzeniem i GoTo do zdjęć M31 aparatem z obiektywem ([astronomy.md](areas/astronomy.md#decyzje)).
Napęd: posiadany silnik z przekładnią 50:1 + harmonic ZF17 100:1 ([mechanics.md](areas/mechanics.md#decyzje)).

## Najbliższa sesja

Części do druku są w `hardware/cad/mount-cube.sc` i `mount-wedge.sc`
([mechanics.md](areas/mechanics.md#stan)). Zostało:

1. Po dostawie ZF17 zmierzyć czoło piasty wejścia, gniazdo Ø25 H7 i płaskość wyjścia
   ([mechanics.md](areas/mechanics.md#fakty-i-pułapki)); model jest już na wymiarach z rysunku.
2. Wydruki próbne: czop Ø25, gniazdo 608, gniazdo ZF17 Ø60,4 z wgłębieniem Ø47,4, adapter wejścia na wałek ze
   spłaszczeniem, wkładki M3/M5, nakrętka M12 i 3/8".
3. Rolki napinające (oś 623 na śrubie M3 w rowku), uchwyty hallotronów, krańcówki.
4. Elektronika: schemat, mapa pinów, układ płytki, wiązka; potem dopasować wycięcia w pokrywie.
5. Obliczenia: środek ciężkości, moment na łożysku RA, ugięcie kostki.
6. BOM z ilościami i linkami.

## Zakupy

- 2× ZF17 100:1 (wersja z wejściem Ø16 H7, do niej adapter `Input adapter`).
- Wyzwalacz PD DUOBAGMA EB1149, powerbank z 12 V PD, 2× kondensator 100 µF ≥25 V, płytka uniwersalna 70×90 mm,
  listwy gniazd żeńskich, krańcówki, hallotrony z magnesami.
- Na oś: pasek GT2 zamknięty 122 mm (6 mm), 2× koło GT2 20T otwór 8 mm, 2× łożysko 608ZZ, wałek Ø8 ze
  spłaszczeniem (D-cut; albo spiłować) ~44 mm, łożysko 623ZZ jako rolka napinająca, 4× M4 (przekładnia), 8× M3×25 i
  8× wkładka M3 (obudowa ZF17), 8× M4×14 (wyjście ZF17), 4× M3×8 (adapter), hallotron A3144 i magnes Ø6×3.
- Kostka i klin: wkładki M3 (8) i M5 (4), nakrętka M12 i pręt M12 z obciążnikiem, nakrętka 3/8", śruby M8 (2,
  oś obrotu) z nakrętkami, śruby M6 (2, blokada) z nakrętkami, śruba bez łba M8×50 z nakrętką, śruby M5 (4),
  zacisk Arca-Swiss z otworem 3/8".
