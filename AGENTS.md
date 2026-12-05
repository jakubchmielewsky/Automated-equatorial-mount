# AGENTS.md — automated-equatorial-mount

Montaż paralaktyczny z trackingiem i GoTo (projekt inżynierski). Dokumentacja i plan: `docs/` (indeks
`docs/README.md`, cele `docs/status.md`). Zasady per część: `apps/api/AGENTS.md`, `apps/web/AGENTS.md`.

## Working with the author

- Reply in Polish; code, comments, identifiers and commit messages in English. UI text in Polish.
- Never commit, branch or push unless asked in that message. Finish, run the checks, suggest commit
  message(s): plain conventional commits, no `Co-Authored-By` trailers.
- Prefer removing unused abstraction over adding it. Build what the current step needs; record the rest in
  the area file under `docs/areas/`.
- Comments: default to none. One or two lines, English, only for what the code cannot say: a non-obvious
  constraint, a library or hardware quirk, why something is deliberately done the unusual way. Never restate
  what the code says; no narration, no parameter docs, no essays.
- Knowledge goes to its area file in `docs/areas/` (rules in `docs/README.md`): research to "Research" (links
  to "Źródła"), a recommendation to "Otwarte decyzje", a decision to "Decyzje" only after the author decides,
  finished work to "Stan". Run `npm run docs:check` after editing docs.

## Repository

| Path                | What                                                           |
| ------------------- | -------------------------------------------------------------- |
| `apps/api`          | Fastify API                                                    |
| `apps/web`          | SvelteKit SPA panel                                            |
| `firmware`          | PlatformIO project for the Arduino Nano (not an npm workspace) |
| `hardware`          | SolidCraft sources (`.sc`), STEP/STL exports, electronics      |
| `packages/tsconfig` | shared TypeScript config                                       |
| `scripts`           | repository scripts                                             |

## Checks

`npm run typecheck`, `npm run lint`, `npm run format:check`, `npx vitest run`, `npm run knip`,
`npm run docs:check`; in `firmware/`: `pio run`.
