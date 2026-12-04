# AGENTS.md — apps/api

Node 26 (TS run natively), Fastify 5, TypeBox. Plan, decisions and research: `docs/` (index `docs/README.md`, current goals
`docs/status.md`). General rules (language, commits, comments, docs): `../../AGENTS.md`.

- Before writing generic infrastructure (HTTP caching, retries, validation…), look for a
  maintained library: first from the stack's own authors (Fastify's `@fastify/*`, Node built-ins, TypeBox),
  then a widely used one. Use it unless it can't do what's needed — then say why in a
  one-line comment. Hand-written versions are harder to read and untested in production.

## Structure

- `src/modules/<concept>/` — anything that knows a domain concept.
  `src/core/` — process infrastructure with state or a lifecycle (envs, logger, HTTP plugins).
  `src/shared/` — stateless generic helpers. `core/` and `shared/` never import `modules/`. A helper lives in
  the first module that needs it and moves to `shared/` at the second, unrelated use.
- Files per module: `<concept>.types.ts` (domain), `.schemas.ts` (TypeBox), `.errors.ts`, `.service.ts`,
  `.routes.ts`; other roles as `<concept>.<role>.ts`.
- Layers: routes (schemas) → service (orchestrates, turns `null` into domain errors) → lower layers.

## Design

- Factories, not classes: `createX(deps)` returns an object literal of methods;
  `export type X = ReturnType<typeof createX>`. Anything that builds an object with methods is `create…`;
  functions doing one thing are verbs; values are nouns.
- Long, self-describing names over short ones. A name should say what the value is without reading the code
  that built it; no abbreviations beyond established ones (`id`, `url`, `db`).
- Composition, never inheritance: behaviour composes through one `deps` object (destructured on the first line)
  and function arguments; types through `&`, `Pick`/`Omit`/`Partial` and discriminated unions with exhaustive
  `switch`. The only class is `AppError`.
- `src/container.ts` (once there are services) wires everything, flat, and returns services only. Resources
  with a lifecycle are created and closed by the entrypoints (`server.ts`, test helpers) and passed in.
- Inputs: one `input` object. Schemas tied to domain types with `schemaOf<T>()`; strict TS — no `any`,
  `satisfies`, `as const`.

## Errors

- `defineError(status, "MODULE_CODE", build)` grouped in `xErrors = { … } as const`. 4xx = the input's fault;
  5xx = ours or a dependency's.
- A value the client needs goes to `details` (returned, not logged: the request line carries only `errorCode`).
- `message` is a full English sentence: capital letter, final period. It is for developers and may change;
  clients branch on `code`, and the panel shows its own text per code.

## Logging (pino, `docs/areas/platform.md`)

- One line per request: `request completed` (`core/http/requestLog.plugin.ts`).
- Levels: `error` = ours to fix (5xx); `warn` = handled but worrying if repeated (retry,
  fallback); `info` = the per-unit lines and process lifecycle; `debug` = steps inside a unit.
  A 4xx or a domain failure is `info` with `errorCode`, not `warn`.
- Constant lowercase messages, data in camelCase fields, error under `err`; log an error once, where it is
  handled.

## API reference text

The OpenAPI document is the public reference and the source of the panel's client; it stays in English. After a
change run `npm run api:generate` from the root.

- `summary`: imperative, sentence case, 2–6 words, verb + object as in the path. Acronyms in capitals.
- `description`: only what the summary and schemas don't say — work done in the background (`202`), what can't
  change later, effects on other resources, when it is rejected. Present tense, 1–3 sentences, names in
  backticks, no "This endpoint…".
- Field `description`: a noun phrase without a final period, saying what the type can't — format, unit, limit,
  relation, default ("Default: 10"). Leave it out when the name says everything.
- Booleans start with "Whether".
- Always describe what the type hides: units, a relation between fields, the rule that makes something
  rejected.
- Response `description`: a noun phrase for what is returned or what happened.

## Tests and checks

- `npx vitest run --project "api:*"` from the repo root (`api:unit`, `api:int`), `npm run typecheck -w apps/api`,
  `npx oxlint`, `npx oxfmt apps/api`. Max 300 lines per file (lint), except `*.routes.ts`; split services instead.
- Integration tests run the whole app through `app.inject`; fake only external hardware and services.
