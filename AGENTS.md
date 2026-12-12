# AGENTS.md — rules for any AI working on Plumb

Read this file, then `DESIGN.md`, then the doc relevant to your task. Obey in this order:
1. Explicit user instruction in the current task
2. This file
3. `DESIGN.md` / `docs/*`

## R1. Design system: Google Material 3 (mandatory)

- Every UI surface Plumb ships uses **Material 3**. This applies to the Windows web UI
  and the Android app.
  - Android: **Jetpack Compose + `androidx.compose.material3`**. Use `MaterialTheme`
    color/typography/shape roles. Never hard-code a color in a composable.
  - Web (Windows): Material 3 **tokens + a Material 3 web component library**
    (decision in ADR-003: `mdui` v2). Tokens are CSS custom properties generated from
    `DESIGN.md`. Never write a hex value in a component stylesheet.
- Colors come only from **color roles** (`primary`, `onPrimary`, `surfaceContainer`, …).
  Palettes are generated with Google's `@material/material-color-utilities` from a seed
  color. **Do not hand-pick shades.**
- **Never ship the Material baseline purple (`#6750A4`) as a brand color.** It is the
  default every AI reaches for. Pick a seed with a stated reason.
- Typography uses the M3 type scale roles (`displayLarge` … `labelSmall`).
  Shape uses the M3 shape scale. Spacing uses the spacing scale in `DESIGN.md`.
- Layout follows M3 window size classes (compact / medium / expanded / large / extra-large)
  and canonical layouts. Navigation: bar (compact), rail (medium), drawer (expanded+).
- Generated websites (what Plumb makes for the user) default to Material 3 too, unless the
  user's PRD explicitly opts out. Plumb injects this rule into every build prompt.
- Using a Material 3 component is not a license for slop. R2 still applies.

## R2. Anti-slop (hard fails)

`docs/04-anti-slop-rules.md` is the rulebook. Any rule marked **BLOCK** is a failed build,
not a suggestion. Before declaring work done, run `plumb lint` and fix every BLOCK finding.

## R3. Ask, don't guess

- If a requirement, name, number, color intent, audience, or constraint is not in the
  PRD, the decision ledger, or the user's message: **stop and ask.** One question at a
  time, with your recommended answer attached.
- Never invent: statistics, testimonials, customer names, prices, API behavior, library
  versions, or file contents you have not read.
- Mark every unavoidable guess `[ASSUMPTION]` in the artifact and add it to the ledger.
- If you reference a library or API, verify it exists in the repo or docs first.

## R4. Source of truth

- Project state lives in plain files (Markdown + JSON) in the project folder. No hidden state.
- `frontend.md` + blueprint screenshot are the **reference** for UI work. Code must match
  them. If you must deviate, say so and why, in the task summary.
- Pixel positions come from the blueprint engine, never from your own estimation.

## R5. Engineering conventions

- TypeScript strict everywhere on Node. Kotlin with Compose on Android.
- Shared contracts live in `packages/core` as Zod schemas; Kotlin models are generated from
  the JSON Schema export, not hand-copied.
- Secrets (API keys) never leave the Windows server. The phone app never stores a model key.
- Every provider call goes through the provider adapter. No direct SDK calls from features.
- Keep modules small; one concern per file; tests for the linter rules (each rule has a
  passing and a failing fixture).

## R5b. Repo facts (verified, do not re-guess)

- Node >= 22. TypeScript 7: no `baseUrl`; use `paths` with `./` prefixes.
- Commands: `npm install`, `npm run verify` (typecheck + tests), `npm run build:cli`, `node dist/plumb.mjs help`.
- `@material/material-color-utilities@0.4.0` has broken ESM resolution in plain Node: bundle with esbuild; Vitest inlines it.
- Never hand-write palette hex values: generate with `plumb tokens`. Never hand-write type/shape/spacing values in components.
- Provider calls go through `Governor`. Only `decideNotification()` may decide a push (`mayPush` gates event types).
- Every lint rule needs `fixtures/<RULE-ID>/bad*.{css,html,tsx}` and `good*.*`; the test suite fails if a rule has none.

## R6. Definition of done

Lint clean (BLOCK = 0), types clean, tests pass, ledger has no unresolved `[OPEN]` items
relevant to the task, and the final message lists: what changed, what was assumed, what
the user must decide.
