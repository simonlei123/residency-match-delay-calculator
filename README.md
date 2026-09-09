# Residency Match Delay Income Calculator

A single-page calculator comparing pre-tax physician earnings and after-tax-funded Roth 401(k) retirement balances before age 67 under earlier and delayed Match scenarios.

Live GitHub Pages URL: https://simonlei123.github.io/residency-match-delay-calculator/

## Calculation Model 2.0

- Specialties: Internal Medicine, Family Medicine, Psychiatry, General Surgery, Anesthesiology, Radiology, Orthopaedic Surgery, Plastic Surgery, Urology, Dermatology, Pathology, Obstetrics & Gynecology, and Pediatrics
- User inputs remain specialty, birth year and earliest Match year. Retirement stays fixed at 67.
- Existing whole-calendar-year convention: include the Match year, stop at birth year + 66. Thus a 1990 birth counts through 2056, excluding 2057.
- Resident salary: retain the existing simplified $70,000 for every paid resident year. No new PGY salary data; no annual or calendar-year adjustment.
- Attending salary: one sourced specialty average for every attending year. No early-career salary steps or annual growth.
- Total income = paid resident years × $70,000 + paid attending years × fixed specialty average. Loss = earlier total − delayed total. Waiting income is zero.
- Income stops at retirement even during training. Both year counts are nonnegative; only resident years before retirement are paid. Full training income is identical when both scenarios complete it.
- Uniform salary basis; no inflation, annual raises, investment income or discounting. Estimates are not future salary guarantees or discounted net present values. No taxes are calculated.
- Fellowship is excluded. Paths are general specialty practice; plastic surgery uses six-year integrated training, pathology uses four-year AP/CP, radiology uses one clinical plus four diagnostic years, and urology uses the five-year minimum. Some real programs or careers take longer.
- All 13 specialties and all 6 interface locales use the same compact two-number hero, four-row comparison table, Calculate button, and numeric animation. The initial reveal requires Calculate; subsequent input changes update amounts and descriptions together. Calculate replays the animation, and reduced-motion preferences are respected.
- Currency switch: USD primary display, with approximate secondary values in CNY, CAD, PKR, TWD, HKD, and INR. Existing fixed rates: 1 USD = RMB 6.8, CA$1.42, ₨278.5, NT$31.7, HK$7.84, ₹94.8. Each non-USD currency also switches the interface language. USD and CAD share English; other modes cover Simplified Chinese, Urdu, Taiwan Traditional Chinese, Hong Kong Traditional Chinese, and Hindi.
- All calculations retain full numeric precision in USD. Convert once at display time; round only displayed values. Compact local amounts can hide small changes due to display rounding.

## Verified salary and training sources

All attending inputs use [Doximity 2026 Physician Compensation Report — Compensation by Specialty](https://www.doximity.com/reports/physician-compensation-report/2026). Report year: **2026**. Compensation survey year: **2025**. Verified **September 8, 2026**.

These are average annual compensation figures, not guaranteed base salaries or new-attending pay. The report uses full-time US physicians and does not isolate a no-fellowship or employed-generalist cohort. Broad specialty averages approximate the modeled paths and may include physicians with extra training. Internal Medicine is not Cardiology; Radiology is not Interventional Radiology. Role, region, workload and career stage affect actual pay; early income can be lower and senior income higher without that being universal.

| Specialty | Residency years | Fixed annual attending income (USD) | Training source |
|---|---:|---:|---|
| Internal Medicine / 内科 | 3 | $339,274 | [ABIM Internal Medicine requirements](https://www.abim.org/certification/policies/internal-medicine-subspecialty-policies/internal-medicine/) |
| Family Medicine / 家庭医学 | 3 | $325,040 | [ABFM Family Medicine residency requirements](https://www.theabfm.org/become-certified/initial-training-requirements/) |
| Psychiatry / 精神科 | 4 | $350,786 | [ABPN Psychiatry certification requirements](https://abpn.org/become-certified/taking-a-specialty-exam/psychiatry/) |
| General Surgery / 普通外科 | 5 | $501,003 | [ABS General Surgery training requirements](https://www.absurgery.org/get-certified/general-surgery/training-requirements/) |
| Anesthesiology / 麻醉科 | 4 | $557,131 | [ABA training program requirements](https://www.theaba.org/training-programs/) |
| Radiology / 放射科 | 5 | $609,684 | [ABR Diagnostic Radiology certification requirements](https://www.theabr.org/get-certified/diagnostic-radiology/) |
| Orthopaedic Surgery / 骨科 | 5 | $696,852 | [ABOS residency requirements](https://www.abos.org/certification/part-i/rules-and-procedures/) |
| Plastic Surgery / 整形外科 | 6 | $625,757 | [ABPS training requirements](https://www.abplasticsurgery.org/residents/training-requirements/) |
| Urology / 泌尿科 | 5 | $566,740 | [ABU residency requirements](https://abu.org/residency-requirements/) |
| Dermatology / 皮肤科 | 4 | $497,509 | [American Board of Dermatology training pathway](https://www.abderm.org/residents-and-fellows/residency-training/dermatology-training-pathway) |
| Pathology / 病理科 | 4 | $410,039 | [American Board of Pathology AP/CP certification requirements](https://abpath.org/abp_boi/) |
| Obstetrics & Gynecology / 妇产科 | 4 | $420,859 | [ABOG residency eligibility requirements](https://www.abog.org/get-certified/specialty-certification/step-1-qualifying-exam/eligibility-requirements) |
| Pediatrics / 儿科 | 3 | $273,665 | [ACGME Pediatrics requirements (2026), section 4.1](https://www.acgme.org/globalassets/pfassets/programrequirements/2026-prs/320_pediatrics_2026.pdf) |

ExchangeRate-API USD reference rates remain the existing June 24, 2026 snapshot; this model update does not change exchange rates. Historical version folders are archived source and are not part of the live Pages entry point.

## Roth 401(k) assumptions

- Initial balance is zero. Contributions start in attending year 1, arrive at each year-end, and stop before the retirement year. No residency contributions or employer match.
- [IRS 2026 employee limits](https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500): under 50, $24,500; ages 50–59 and 64+, $32,500; ages 60–63, $35,750. Year-end age determines the limit. The higher catch-up replaces the ordinary catch-up.
- Year-end balance = prior balance × 1.075 + contribution. The assumed 7.5% real annual return is after inflation; approximately 10% before inflation is a model assumption, not a guaranteed return or conservative lower bound. Fund fees and market volatility are not modeled.
- Contributions and balances are expressed in constant 2026 purchasing-power USD. Keeping contributions fixed in real terms implicitly assumes future nominal limits keep pace with inflation; it does not predict IRS changes.
- After-tax means the contributions come from after-tax earnings. The model does not calculate income tax. Qualified U.S. federal tax-free withdrawal at the modeled retirement age also requires the [five-tax-year period](https://www.irs.gov/retirement-plans/retirement-plans-faqs-on-designated-roth-accounts), counted from January 1 of the first contribution year. Scenarios failing that period display a warning.
- Retirement account difference = earliest balance − delayed balance. This is separate from pre-tax wage loss: contributions already come from earnings and cannot be added again as a total loss. Neither amount is a discounted net present value.

## Validation

See [Model 2.0 validation](docs/calculation-model-2.0-validation.md) for the requested case, every specialty, retirement boundaries, currency and language coverage. Tests use an independent year-by-year income ledger across every currently selectable birth/Match year combination.

The approved [Chinese IM design](docs/chinese-im-redesign-validation.md) is now shared by all specialties and languages. See [global rollout validation](docs/global-rollout-validation.md) for release checks. Wages and Roth are compared separately; there is no combined net-loss figure. Model 2.0 explanations and current-specialty salary/training sources remain in one expandable methodology section.

## Commands

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
npm run build:pages
npm run preview:pages -- --host 127.0.0.1
```

`npm run build:pages` creates the static GitHub Pages artifact in `pages-dist/`.
