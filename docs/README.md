# Automated Equatorial Mount — dokumentacja

Montaż paralaktyczny z trackingiem i GoTo. Kod: `apps/api`, `apps/web`, `firmware/`, `hardware/`.

## Pliki

| Plik                                         | Temat                                     |
| -------------------------------------------- | ----------------------------------------- |
| [status.md](status.md)                       | cele, kolejność prac                      |
| [areas/mechanics.md](areas/mechanics.md)     | mechanika, CAD, druk 3D                   |
| [areas/electronics.md](areas/electronics.md) | elektronika                               |
| [areas/firmware.md](areas/firmware.md)       | firmware                                  |
| [areas/protocol.md](areas/protocol.md)       | komunikacja API ↔ Nano                    |
| [areas/astronomy.md](areas/astronomy.md)     | astronomia                                |
| [areas/api.md](areas/api.md)                 | `apps/api`                                |
| [areas/frontend.md](areas/frontend.md)       | `apps/web`                                |
| [areas/platform.md](areas/platform.md)       | repozytorium, narzędzia, testy, wdrożenie |

## Układ pliku obszaru

Każdy plik w `areas/` ma te same sekcje (puste pominięte), w tej kolejności:

- **Stan** — co działa (zrobione kroki trafiają tutaj).
- **Następne kroki** — specyfikacje kroków do zrobienia, „Później”.
- **Otwarte decyzje** — opcje i rekomendacja; czekają na autora.
- **Decyzje** — podjęte przez autora, z datą, gdy nowsze niż pierwotny plan.
- **Specyfikacja** — działające podsystemy: kontrakty, niezmienniki, to, czego nie widać w kodzie.
- **Fakty i pułapki** — zweryfikowane zachowania bibliotek i usług.
- **Research** — liczby i wnioski z datą.
- **Źródła** — linki do researchu z tego pliku.

## Zasady

- Jeden temat w jednym pliku obszaru; jeden fakt w jednym miejscu. Gdzie indziej — link, nigdy kopia.
- Nowa wiedza: research → „Research” (+ „Źródła”) właściwego obszaru; rekomendacja → „Otwarte decyzje”; decyzja
  autora → „Decyzje”; zrobione → „Stan”; cele najbliższej sesji → `status.md` (po zrobieniu: wpis w „Stan”
  obszaru, nowe cele z „Następnych kroków”).
- Zmiana decyzji: nowy wpis z datą, który mówi, co zastępuje — bez cichego przepisywania starego.
- Temat na styku obszarów: pełny opis w jednym pliku, w pozostałych link.
