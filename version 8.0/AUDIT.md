| ID | Severity | Auto-fixable | One-line title |
|---|---|---|---|
| F1 | BUG | yes | Missing `.openai/hosting.json` breaks `npm run build` |
| F2 | CORRECTNESS | no | Birth-year picker and age validation do not line up |
| F3 | I18N | yes | Urdu/Hindi `scenarioSummary` drops the attending path argument |
| F4 | I18N | no | Urdu/Hindi specialty labels are localized, but most attending paths are English |
| F5 | I18N | no | Taiwan locale inherits Simplified Chinese fallback copy |
| F6 | I18N | no | Traditional Chinese conversion table leaks Simplified specialty text |
| F7 | CONTENT | no | README specialty and currency docs are behind the app |
| F8 | CONTENT | no | Dermatology MGMA benchmark links to a non-MGMA page |
| F9 | CONTENT | no | Exchange-rate source date is hardcoded in locale copy |
| F10 | A11Y | yes | Sources disclosure button has weak semantics |
| F11 | NIT | no | Unused currency notes and template DB surface remain in the app |

### F1 — Missing `.openai/hosting.json` breaks `npm run build`  [BUG] (auto-fixable: yes)
- File: vite.config.ts:4
- Problem: `vite.config.ts` imports `./.openai/hosting.json` at module load, but `version 8.0/.openai` does not exist. `npm run build` fails before the guarded copy step in `package.json:10` can run. The same file exists in the repo root and sibling `version 7.0/.openai/hosting.json`, but not in this project root.
- Proposed fix: Restore `version 8.0/.openai/hosting.json` from the current repo/root hosting config, or make `vite.config.ts` load a safe default when the file is absent.

### F2 — Birth-year picker and age validation do not line up  [CORRECTNESS] (auto-fixable: no)
- File: app/page.tsx:822
- Problem: `birthYearOptions()` always exposes `1970-2010`, while `isValid` accepts current ages `18-65` at `app/page.tsx:946`. On 2026-06-24, that valid age window is birth years `1961-2008`: UI options `2009` and `2010` are always invalid, and valid birth years `1961-1969` cannot be selected. `matchYearOptions()` does line up with `MATCH_YEAR_MIN/MAX` (`2010-2040`).
- Proposed fix: Decide whether the product wants fixed birth-year coverage or age-derived coverage. If age-derived, compute birth-year options from `detectedYear`, min age `18`, and max age `65`.

### F3 — Urdu/Hindi `scenarioSummary` drops the attending path argument  [I18N] (auto-fixable: yes)
- File: lib/copy.ts:211
- Problem: `app/page.tsx:1106` passes `(years, specialty, selectedSpecialtyPath)` to every locale. English, Chinese, Taiwan, and Hong Kong summaries accept all three args, but Urdu at `lib/copy.ts:211` and Hindi at `lib/copy.ts:394` accept only `(years, specialty)`, so the specialty-specific attending path is silently ignored in the main result summary.
- Proposed fix: Change the Urdu and Hindi `scenarioSummary` functions to accept the existing third `attendingPath` argument and interpolate it into the summary.

### F4 — Urdu/Hindi specialty labels are localized, but most attending paths are English  [I18N] (auto-fixable: no)
- File: app/page.tsx:655
- Problem: `LOCALIZED_SPECIALTY_LABELS` covers all specialties for `hi` and `ur` at `app/page.tsx:625-652`, but `LOCALIZED_ATTENDING_PATHS` covers only `internal-medicine` at `app/page.tsx:658-665`. Because `specialtyContentLocaleFor()` returns `en` for `hi` and `ur`, the footer path at `app/page.tsx:1230` falls back to English for every other specialty.
- Proposed fix: Add Hindi and Urdu attending-path translations for every specialty, or explicitly choose an English fallback strategy and make the UI/copy consistent with that choice.

### F5 — Taiwan locale inherits Simplified Chinese fallback copy  [I18N] (auto-fixable: no)
- File: lib/copy.ts:256
- Problem: `zhTW` spreads `BASE_COPY.zh` and does not override several rendered keys. The most visible leak is `delayTitle`, inherited from `lib/copy.ts:151`, which renders `延迟 1 年` instead of Traditional `延遲 1 年`. The same spread also leaves key parity dependent on manual inspection rather than tests.
- Proposed fix: Add explicit `zhTW` overrides for all rendered keys that are not intentionally identical, and add a copy parity test to catch future fallback leaks.

### F6 — Traditional Chinese conversion table leaks Simplified specialty text  [I18N] (auto-fixable: no)
- File: app/page.tsx:668
- Problem: `traditionalizeMedicalText()` uses a small replacement list. It does not cover many Simplified terms in specialty paths/caveats, e.g. the orthopaedics path at `app/page.tsx:247` becomes `以骨科醫生身份在普通骨科、创伤、运动醫學、关节、脊柱相关或集团诊所崗位獨立執業`, still leaking `创伤`, `运动`, `关节`, `相关`, `集团`, and `诊所`.
- Proposed fix: Prefer explicit `zhTW`/`zhHK` path, caveat, and benchmark-detail strings for every specialty, or use a vetted conversion/glossary workflow and test representative rendered text.

### F7 — README specialty and currency docs are behind the app  [CONTENT] (auto-fixable: no)
- File: README.md:11
- Problem: README lists specialties through Pediatrics only, but the app also includes Orthopaedic Surgery, Plastic Surgery, and Urology at `app/page.tsx:240`, `app/page.tsx:291`, and `app/page.tsx:342`. README also says the currency switch is RMB-only at `README.md:22` and cites `CFETS USD/CNY` at `README.md:34`, while the app now has seven currencies and ExchangeRate-API copy. The fixed rates themselves sanity-check against `https://open.er-api.com/v6/latest/USD` on 2026-06-24: CNY `6.800403`, CAD `1.419655`, PKR `278.49703`, TWD `31.710654`, HKD `7.841084`, INR `94.813731`, matching the rounded code values.
- Proposed fix: Update README specialty list, currency section, source list, and build prerequisite notes to match the current app and source policy.

### F8 — Dermatology MGMA benchmark links to a non-MGMA page  [CONTENT] (auto-fixable: no)
- File: app/page.tsx:424
- Problem: The benchmark source is labeled `MGMA 2025`, but the `href` points to `panaceafinancial.com` at `app/page.tsx:427`, unlike the anesthesiology MGMA benchmark which points to `mgma.com` at `app/page.tsx:235`. This makes the displayed source and linked source internally inconsistent.
- Proposed fix: Use a primary MGMA URL if that is the intended source, or relabel the source/details to make clear that the link is a secondary Panacea page citing MGMA.

### F9 — Exchange-rate source date is hardcoded in locale copy  [CONTENT] (auto-fixable: no)
- File: lib/copy.ts:114
- Problem: The UI hardcodes the ExchangeRate-API update date across locales (`lib/copy.ts:114`, `186`, `251`, `310`, `373`, `434`). It is accurate for the current audit date, but it will stale independently from the fixed numeric constants in `lib/currency.ts:10-18`.
- Proposed fix: Centralize rate metadata next to the constants, document the refresh cadence, and update the copy only when the rates are intentionally refreshed.

### F10 — Sources disclosure button has weak semantics  [A11Y] (auto-fixable: yes)
- File: app/page.tsx:1188
- Problem: The disclosure control uses a `<button>` containing an `<h2>` at `app/page.tsx:1194`, and `aria-expanded` has no `aria-controls` target. The visual behavior works, but the heading/button structure is invalid/fragile for assistive technology, and the expanded region is not programmatically tied to the control.
- Proposed fix: Move the heading outside the button or replace it with phrasing content inside the button, add an `id` to the expandable details region, and set `aria-controls` on the button.

### F11 — Unused currency notes and template DB surface remain in the app  [NIT] (auto-fixable: no)
- File: lib/currency.ts:7
- Problem: `CurrencyConfig.note` is required and populated for every currency, but no app or test code reads `.note`. Separately, `db/schema.ts` is intentionally empty and only `examples/d1` imports `getDb`; the calculator itself does not use Drizzle data. This leaves unused/template surface in a static-ish calculator and makes the build/deployment story harder to reason about.
- Proposed fix: Decide whether these are future product hooks or leftover template code. If leftover, remove the unused `note` field/values and prune or document the DB/example/Drizzle surface.

## VERIFICATION

- `npm test` — PASS: `tests 23`, `pass 23`, `fail 0`.
- `npm run lint` — PASS: ESLint completed with no reported issues.
- `npm run build` — FAIL: `failed to load config from .../version 8.0/vite.config.ts`; `[UNRESOLVED_IMPORT] Could not resolve './.openai/hosting.json' in vite.config.ts`; error points to `vite.config.ts:4:27`.
- `npm run build:pages` — PASS: Vite built `pages-dist/index.html`, `pages-dist/assets/index-BFVa_S1X.css`, and `pages-dist/assets/index-CABLY1Sw.js`.
