import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const view = readFileSync(new URL("../components/MatchDelayCalculator.tsx", import.meta.url), "utf8");
const animation = readFileSync(new URL("../components/AnimatedCurrency.tsx", import.meta.url), "utf8");

describe("shared calculator UI wiring", () => {
  it("uses the same view and models for every specialty and currency", () => {
    assert.match(page, /return <MatchDelayCalculator/);
    assert.match(page, /localeForCurrency\(CURRENCIES\[currencyCode\]\)/);
    assert.match(page, /buildScenarios\(parsedMatchYear, parsedBirthYear, selectedSpecialty\)/);
    assert.doesNotMatch(page + view, /supportsRothPreview|ChineseImCalculator/);
    assert.match(view, /buildRothScenarios\(scenarios, Number\(birthYear\)\)/);
    assert.match(view, /Object\.values\(CURRENCIES\)\.map/);
    assert.match(view, /specialties\.map/);
  });
  it("retains Calculate, input updates, replay, and reduced-motion support", () => {
    assert.match(page, /onCalculate=\{\(\) => setGenerated\(true\)\}/);
    assert.doesNotMatch(page, /setGenerated\(false\)/);
    assert.match(view, /data-testid="calculate"/);
    assert.match(view, /onCalculate\(\); setAnimationRun/);
    assert.match(view, /AnimatedCurrency key=\{animationRun\}/);
    assert.match(animation, /requestAnimationFrame/);
    assert.match(animation, /usePrefersReducedMotion/);
    assert.match(page, /currentAge >= MIN_AGE && currentAge <= MAX_AGE/);
    assert.match(page, /const MIN_AGE = 18/);
    assert.match(page, /const MAX_AGE = 65/);
  });
  it("keeps semantic comparison, one expandable model, and actual boundary warnings", () => {
    assert.match(view, /<table/);
    assert.match(view, /<caption/);
    assert.match(view, /scope="col"/);
    assert.match(view, /scope="row"/);
    assert.match(view, /<details[\s\S]*data-testid="methodology"/);
    assert.match(view, /data-testid="training-boundary"/);
    assert.match(view, /data-testid="roth-qualification"/);
    assert.match(view, /specialty\.trainingSource\.href/);
    assert.match(view, /specialty\.salarySource\.href/);
    assert.match(view, /locale === "ur" \? "rtl" : "ltr"/);
    assert.match(view, /<bdi dir="ltr"/);
    assert.doesNotMatch(view, /鼠标悬停|滑鼠懸停/);
  });
});
