# Astronomia

## Stan

## Następne kroki

## Otwarte decyzje

- **Korekcja prowadzenia z plate solvingu (rekomendacja: etapami).**
  1. Plate solving do GoTo: synchronizacja pozycji i centrowanie obiektu (ASTAP lub lokalny astrometry.net).
  2. Solve każdej klatki: przesunięcie z powrotem na cel między klatkami i korekta prędkości śledzenia na dryf
     (niedokładne ustawienie na biegun, refrakcja).
  3. PEC uczony z plate solvingu: seria krótkich klatek przez kilka okresów błędu, dopasowanie krzywej błędu do
     kąta generatora fali i kompensacja w firmware. Kąt generatora wynika wprost z licznika kroków
     (kroki / (200 × mikrokroki × 50) mod 1), bo między silnikiem a harmonikiem nic się nie ślizga.
  4. Opcjonalnie później: guiding PHD2 z osobną kamerką.

  Plate solving raz na klatkę nie usunie rozmycia wewnątrz klatki (błąd okresowy ~0,2″/s,
  [Research](#research)); robi to dopiero PEC albo guiding z korektą co 1–3 s. Dokładność solve'a ~0,1–0,5 px
  (~1–2″ przy 4–6″/px) wystarczy do zmierzenia błędu ±10–30″. Do protokołu z Nano potrzebna będzie korekta
  prędkości osi i krótki impuls korekcyjny ([protocol.md](protocol.md)).

## Decyzje

- 2026-12-05: cel projektu to zdjęcia M31 (Andromedy) aparatem bezlusterkowym z długim obiektywem manualnym;
  bez teleskopu. Kandydaci: Sony A7 (pełna klatka) lub Fujifilm X-T30 III (APS-C).

## Specyfikacja

## Fakty i pułapki

## Research

- 2026-12-05, skala i pole widzenia dla M31 (widoczny rozmiar ~3°×1°); skala = 206,265 × piksel [µm] / ogniskowa
  [mm]. Sony A7: piksel ~5,9 µm, matryca 35,6×23,8 mm; X-T30 III: piksel ~3,76 µm, matryca 23,5×15,6 mm.

  | Aparat    | Ogniskowa | Skala    | Pole widzenia |
  | --------- | --------- | -------- | ------------- |
  | Sony A7   | 200 mm    | ~6,1″/px | ~10,2°×6,8°   |
  | Sony A7   | 300 mm    | ~4,1″/px | ~6,8°×4,5°    |
  | X-T30 III | 135 mm    | ~5,7″/px | ~9,9°×6,6°    |
  | X-T30 III | 200 mm    | ~3,9″/px | ~6,7°×4,5°    |

- 2026-12-05, tolerancja prowadzenia bez guidingu: dryf poniżej ~1 px na klatkę, czyli przy ~4″/px i 60 s około
  0,07″/s. Błąd okresowy taniego harmonica bywa rzędu ±10–30″ (do zmierzenia na ZF17). Wał generatora fali przy
  śledzeniu robi 100 obrotów na dobę gwiazdową (~14,4 min na obrót), a główna składowa błędu ma zwykle okres połowy
  obrotu (~7,2 min). Przy ±15″ i okresie 7,2 min maksymalna prędkość błędu to ~0,22″/s, czyli ~13″ (~3 px) na
  klatkę 60 s. Bez guidingu lub korekcji błędu okresowego (PEC) realne są klatki ~15–20 s; z guidingiem 60–120 s.
  Błędy silnika i przekładni planetarnej są dzielone przez 100 lub 5000, więc pomijalne.

## Źródła
