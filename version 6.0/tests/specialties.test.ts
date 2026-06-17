import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const pageSource = readFileSync(new URL("../app/page.tsx", import.meta.url), {
  encoding: "utf8",
});

describe("specialty data", () => {
  it("adds Dermatology with bilingual labels and source-backed assumptions", () => {
    assert.match(pageSource, /id: "dermatology"/);
    assert.match(pageSource, /en: "Dermatology"/);
    assert.match(pageSource, /zh: "皮肤科"/);
    assert.match(pageSource, /residencyYears: 4/);
    assert.match(pageSource, /American Board of Dermatology/);
    assert.match(pageSource, /Doximity 2025/);
    assert.match(pageSource, /\$508,401/);
    assert.match(pageSource, /Medscape 2025/);
    assert.match(pageSource, /\$454,000/);
    assert.match(pageSource, /MGMA 2025/);
    assert.match(pageSource, /\$530,700/);
    assert.match(pageSource, /Marit Dermatologist salary data/);
  });

  it("explains dermatology clinic ownership upside in English and Chinese", () => {
    assert.match(pageSource, /open or buy a solo practice/);
    assert.match(pageSource, /conservative employed-style/);
    assert.match(pageSource, /自己开设或买入诊所/);
    assert.match(pageSource, /保守的雇佣制/);
  });
});
