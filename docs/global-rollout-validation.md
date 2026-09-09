# Global rollout validation — Calculation Model 2.0 + Roth 401(k)

Verified September 8, 2026. This report supersedes the scope limits in the earlier Chinese IM prototype reports; those documents record prior review stages.

## Scope and interface

- All 13 current specialties share one view and the same wage/Roth calculation functions.
- All 6 interface locales are covered: English, Simplified Chinese, Taiwan Traditional Chinese, Hong Kong Traditional Chinese, Hindi, and Urdu. All 7 existing currency modes remain available: USD, CNY, CAD, PKR, TWD, HKD, INR.
- Calculate is required for the first reveal. Changing specialty, birth year, Match year, or currency after that updates amounts and explanations. Calculate replays the animation; the existing reduced-motion behavior is preserved.
- The approved compact hero, baseline totals at upper right, four-row comparison table, single expandable methodology, footer links, and separate wage/Roth loss labels are retained. USD figures use 万美元/萬美元 in Chinese modes and whole USD elsewhere. Native-currency approximations are secondary and are converted only once.
- Urdu uses RTL layout, logical spacing/borders, and isolated LTR USD figures. All locales use native prose and current-specialty names, training paths, source links, and salary inputs.

## Automated and independent checks

- `npm test`: 80 tests passed, no failures. Includes exact report values for all 13 specialties, current input-range annual ledgers, independently summed Roth contribution future values, salary invariance by calendar year, currency conversion/rounding, all 6 locale key/placeholder sets, all 13 translated specialty paths, Traditional Chinese parity, and shared UI wiring.
- `npm run lint`: passed.
- `npx tsc --project tsconfig.validation.json --noEmit`: passed for active app/components/lib/hooks/pages source; archived source versions are excluded from this local type check.
- `npm run build` and `npm run build:pages`: passed. GitHub Pages uses its existing `/residency-match-delay-calculator/` base path and deployment workflow.
- Independent source/math audit: 13 specialties × 48 selectable birth years × 31 Match years × 4 scenarios = **77,376 scenarios**. Age-band annuity closed forms independently verify Roth balances; maximum floating-point discrepancy $0.0000000224. Salary/retirement boundaries and nonnegative totals passed.

## Browser validation

- **91 combinations** (13 specialties × 7 currency modes): all visible baseline totals, hero losses, four-row wage/Roth differences, attending years, exact-dollar titles, secondary conversion values, translated title/hero/path, training-source URL, direction, and page overflow checked. All passed.
- **21 boundary checks** (7 currency modes × 3 IM cases, birth 1961, Match 2024/2025/2028): verified one/zero attending years, clipped training, zero retirement contributions, zero total earnings after retirement, dynamic warnings, and five-tax-year qualification. Both visible primary values and exact amounts passed.
- **28 responsive checks** (7 currencies × widths 320/375/640/1024): no page or hero-number overflow. Found and corrected oversized whole-dollar hero numbers at 640 px. Tables retain local horizontal scrolling where needed.
- Observed live number animation: Calculate replay changed the Chinese IM loss from $19.1万美元 in motion to $33.9万美元 at rest. First reveal and automatic input changes also verified.
- Required 1990/2027 IM case: 3 resident years, 27/26/25/24 attending years through 2056. Wage differences exactly $339,274 / $678,548 / $1,017,822.
- Approved 2000/2026 IM case: 38/37/36/35 attending years through 2066; baseline wages $13,102,412, Roth $5,050,117.90. Roth differences $355,860.07 / $686,892.70 / $994,830.02 before display rounding.

## All-specialty default results

Birth 1990, earliest Match 2027, retirement 67. USD values rounded only for this table. Full-precision values are used internally.

| Specialty | Earliest total wages | Earliest Roth balance | Wage losses: 1 / 2 / 3 years | Roth losses: 1 / 2 / 3 years |
|---|---:|---:|---|---|
| internal-medicine | $9,370,398 | $2,251,605 | 339,274 / 678,548 / 1,017,822 | 160,615 / 310,024 / 449,010 |
| family-medicine | $8,986,080 | $2,251,605 | 325,040 / 650,080 / 975,120 | 160,615 / 310,024 / 449,010 |
| psychiatry | $9,400,436 | $2,090,990 | 350,786 / 701,572 / 1,052,358 | 149,409 / 288,395 / 417,683 |
| general-surgery | $12,875,075 | $1,941,581 | 501,003 / 1,002,006 / 1,503,009 | 138,985 / 268,274 / 388,543 |
| anesthesiology | $14,765,406 | $2,090,990 | 557,131 / 1,114,262 / 1,671,393 | 149,409 / 288,395 / 417,683 |
| radiology | $15,592,100 | $1,941,581 | 609,684 / 1,219,368 / 1,829,052 | 138,985 / 268,274 / 388,543 |
| orthopaedic-surgery | $17,771,300 | $1,941,581 | 696,852 / 1,393,704 / 2,090,556 | 138,985 / 268,274 / 388,543 |
| plastic-surgery | $15,438,168 | $1,802,596 | 625,757 / 1,251,514 / 1,877,271 | 129,289 / 249,557 / 361,435 |
| urology | $14,518,500 | $1,941,581 | 566,740 / 1,133,480 / 1,700,220 | 138,985 / 268,274 / 388,543 |
| dermatology | $13,215,234 | $2,090,990 | 497,509 / 995,018 / 1,492,527 | 149,409 / 288,395 / 417,683 |
| pathology | $10,941,014 | $2,090,990 | 410,039 / 820,078 / 1,230,117 | 149,409 / 288,395 / 417,683 |
| obstetrics-gynecology | $11,222,334 | $2,090,990 | 420,859 / 841,718 / 1,262,577 | 149,409 / 288,395 / 417,683 |
| pediatrics | $7,598,955 | $2,251,605 | 273,665 / 547,330 / 820,995 | 160,615 / 310,024 / 449,010 |

## Sources and scope

The [README source table](../README.md#verified-salary-and-training-sources) records each fixed annual salary, training duration, report year, and official training link. All 13 salaries match the [Doximity 2026 report](https://www.doximity.com/reports/physician-compensation-report/2026), based on the 2025 survey. General specialties use their named report categories, not subspecialty replacements. The broad averages do not isolate a no-fellowship cohort or starting salary; this limitation appears in every language.

The orthopedic source now points directly to [ABOS Rules and Procedures](https://www.abos.org/certification/part-i/rules-and-procedures/), whose 2026 rules state five years/60 months. No training duration or new resident salary assumption was introduced.

Roth uses [IRS 2026 employee limits](https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500) and the [designated Roth account rules](https://www.irs.gov/retirement-plans/retirement-plans-faqs-on-designated-roth-accounts). The 7.5% real / approximately 10% nominal returns are modeling assumptions. Contributions are fixed in 2026 purchasing-power dollars, not a forecast of future nominal IRS caps. No inflation is subtracted twice. The five-tax-year requirement is checked at retirement, and after-tax contributions do not imply every balance is automatically tax-free to withdraw. Wages and Roth balances are not added as a total loss.

## Release

Published to [the existing GitHub Pages website](https://simonlei123.github.io/residency-match-delay-calculator/).

- Application commit: `b51857a7aafe484a1ddfb9f915f715facae62cf3`.
- [Release workflow 34302668088](https://github.com/simonlei123/residency-match-delay-calculator/actions/runs/34302668088): build and deployment succeeded; CI independently passed tests, lint, and the production Pages build.
- Live source-map verification: all **18 application sources** (controller, shared view, models, currencies, animation, and 6 locale data files) match the validated checkout byte-for-byte. Build asset names differ between environments; verification uses the actual deployed sources and rendered results, not an assumed local asset filename.
- Repeated **all 91 specialty/currency combinations on the public URL**: every visible baseline, loss, attending-year count, converted amount, translated path, and source link passed.
- Repeated all **28 responsive checks on the public URL**: no page or hero-number overflow. No browser console errors.
- Final user-facing tab opens the published Simplified Chinese IM view, birth 1990 / Match 2027, with Calculate and the animated results present.
