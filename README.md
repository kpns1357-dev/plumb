# Plumb (working title)

Stops AI from producing generic "AI slop" websites. It interviews you (`/grill-me`), locks decisions in a ledger,
generates Material 3 tokens from a seed you choose, **lints generated code against a ban-list**, scores the result out of 10,
and only pushes a notification when the score reaches **9.7**.

Status: **M0** (foundations + the logic cores). See `docs/M0-STATUS.md` before relying on anything.
Design system for Plumb and everything it generates: **Google Material 3**. Rules for any AI working here: `AGENTS.md`.

## Run it on Windows (PowerShell)

```powershell
node -v                      # tested on 22.x
npm install
npm run verify               # typecheck + 168 tests
npm run build:cli
node dist/plumb.mjs help
```

Try it:

```powershell
# Material 3 palette from a seed (baseline purple and indigo/violet are rejected)
node dist/plumb.mjs tokens --seed "#006B5E" --out .\demo

# Lint a project folder; exit code 1 if any BLOCK finding
node dist/plumb.mjs lint .\fixtures\pages\slop-landing
node dist/plumb.mjs lint .\demo

# Walk the /grill-me interview (the engine picks the question)
node dist/plumb.mjs answer --ledger .\ledger.json --id G1 --value "Dock scheduling for warehouses"
node dist/plumb.mjs next   --ledger .\ledger.json
```

### Live model test (needs your own key; never committed or logged)

```powershell
$env:NVIDIA_API_KEY = "nvapi-..."      # from build.nvidia.com
node dist/plumb.mjs models             # lists models; flags possible vision-capable ones (verify each)
node dist/plumb.mjs smoke              # one real call to nvidia/nemotron-3-ultra-550b-a55b
```

Please send me the output of `smoke`. It settles assumptions A1 and A2 in `docs/M0-STATUS.md`.

## Layout

```
packages/core        constants (9.7), schemas, quality score, skip policy, strategy ladder
packages/tokens      seed -> Material 3 roles/type/shape/spacing -> CSS, Kotlin, DESIGN front matter
packages/lint        anti-slop rules + fixtures
packages/providers   OpenAI-compatible adapter, NVIDIA preset, rate-limit governor, redacting logger
packages/interview   /grill-me decision tree and ledger engine
apps/cli             the `plumb` command
fixtures/            good/bad sample per rule, plus a slop page and a clean Material 3 page
docs/                PRD, architecture, rules, roadmap, M0 status
```
