# Platforma

## Stan

## Następne kroki

## Otwarte decyzje

## Decyzje

- 2026-12-05: CAD w SolidCraft 0.55 (RPM, `/usr/bin/solidcraft-cli`), sterowany przez agenta po MCP; źródła `.sc` w
  `hardware/cad/`, eksporty w `hardware/export/step|stl/`.

## Specyfikacja

## Fakty i pułapki

- SolidCraft MCP: wpis globalny w `~/.claude.json` (dodany przez aplikację) nie ma `--allow-path`, więc zapis do repo
  jest odrzucany. Projektowy `.mcp.json` (dostęp do `hardware/cad` i `hardware/export`) działa dopiero po
  zatwierdzeniu serwera w `/mcp`. Obejście: zapis do folderu roboczego serwera (`/tmp/solidcraft-mcp-*`, podany w
  błędzie) i skopiowanie do repo.
- SolidCraft MCP, sposób pracy: najpierw `skill_reference {"skill":"solidcraft-modeling"}`, potem `inspect_design`;
  budowa w kilku `batch` z `expect` (objętość i obrys policzone wcześniej), pozycje otworów z
  `body_topology {"faces":"cylinders"}`. Aplikacja musi mieć włączone Preferences → Assistant → Agents through MCP →
  „Let AI agents connect” (most na 127.0.0.1:27878), inaczej serwer działa bez okna.
- SolidCraft: `timeline.delete` szkicu usuwa zależne cechy, ale wzór (pattern) z nich zostaje z błędem i trzeba go
  usunąć osobno. Parametr usuwa się `parameters.delete` (nie `remove`). `new_design` i `open` porzucają niezapisaną
  pracę.

## Research

## Źródła
