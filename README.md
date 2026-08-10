# Residency Match Delay Income Calculator

A single-page calculator for estimating how a 1-3 year delay in residency Match
timing may affect nominal pre-tax physician-track income through age 67.

Live GitHub Pages URL:
https://simonlei123.github.io/residency-match-delay-calculator/

## Model

- Specialties: Internal Medicine, Family Medicine, Psychiatry, General Surgery,
  Anesthesiology, Radiology, Orthopaedic Surgery, Plastic Surgery, Urology,
  Dermatology, Pathology, Obstetrics & Gynecology, and Pediatrics
- User inputs: specialty, birth year, and earliest possible Match year
- Retirement age: 67
- Fellowship: not included; the model uses the fastest route to independent
  practice
- Resident salary: $70,000 in 2025, grown 3% annually
- Attending salary: specialty-specific conservative 2025 inputs, grown 3%
  annually
- Delay years before residency: $0 physician-track income
- Currency switch: USD primary display; non-USD modes show approximate secondary
  values in CNY, CAD, PKR, TWD, HKD, and INR using fixed rates from
  `lib/currency.ts` (1 USD = RMB 6.8, CA$1.42, ₨278.5, NT$31.7, HK$7.84,
  ₹94.8). Each non-USD currency also switches the interface language.

## Sources

The app footer lists the modeling sources and assumptions, including:

- ACGME / specialty training pathway sources
- AAMC resident salary context
- Medscape, Doximity, MGMA, AMGA, Panacea Financial, and Marit salary references
- BLS OEWS wage tables
- BLS Employment Cost Index
- ExchangeRate-API USD reference rates

## Commands

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
npm run build:pages
```

`npm run build:pages` creates the static GitHub Pages artifact in
`pages-dist/`.
