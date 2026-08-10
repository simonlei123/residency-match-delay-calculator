import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const pageSource = readFileSync(new URL("../app/page.tsx", import.meta.url), {
  encoding: "utf8",
});

function firstBetween(source: string, start: string, end: string) {
  const startIndex = source.indexOf(start);
  assert.notEqual(startIndex, -1, `Missing start marker: ${start}`);

  const endIndex = source.indexOf(end, startIndex);
  assert.notEqual(endIndex, -1, `Missing end marker: ${end}`);

  return source.slice(startIndex, endIndex);
}

describe("calculator layout", () => {
  it("keeps specialty inside the input panel and currency in the header", () => {
    const header = firstBetween(pageSource, "<header", "</header>");
    const inputPanel = firstBetween(pageSource, "<aside", "{copy.calculate}");

    assert.match(header, /copy\.currencyAria/);
    assert.doesNotMatch(header, /copy\.specialty/);
    assert.doesNotMatch(header, /selectedSpecialtyLabel/);
    assert.match(inputPanel, /copy\.specialty[\s\S]*copy\.birthYear[\s\S]*copy\.earliestMatchYear/);
    assert.match(pageSource, /const MIN_AGE = 18;/);
    assert.match(pageSource, /const MAX_AGE = 65;/);
    assert.match(pageSource, /function birthYearOptions\(detectedYear: number\)/);
    assert.match(pageSource, /detectedYear - MAX_AGE/);
    assert.match(pageSource, /detectedYear - MIN_AGE/);
    assert.match(pageSource, /currentAge >= MIN_AGE[\s\S]*currentAge <= MAX_AGE/);
    assert.match(pageSource, /birthYearOptions\(detectedYear\)/);
    assert.doesNotMatch(pageSource, /BIRTH_YEAR_SPREAD/);
  });

  it("uses local specialty names for Taiwan, Hong Kong, India, and Pakistan currency modes", () => {
    assert.match(pageSource, /zhTW:[\s\S]*?"family-medicine": "家庭醫學科"/);
    assert.match(pageSource, /zhTW:[\s\S]*?psychiatry: "精神醫學科"/);
    assert.match(pageSource, /zhTW:[\s\S]*?"general-surgery": "一般外科"/);
    assert.match(pageSource, /zhTW:[\s\S]*?radiology: "放射診斷科"/);
    assert.match(pageSource, /zhHK:[\s\S]*?dermatology: "皮膚科"/);
    assert.doesNotMatch(pageSource, /皮膚及性病科/);
    assert.match(pageSource, /zhHK:[\s\S]*?urology: "泌尿外科"/);
    assert.match(pageSource, /zhHK:[\s\S]*?radiology: "放射科"/);
    assert.match(pageSource, /hi:[\s\S]*?"internal-medicine": "आंतरिक चिकित्सा"/);
    assert.match(pageSource, /hi:[\s\S]*?"orthopaedic-surgery": "अस्थि रोग"/);
    assert.match(pageSource, /hi:[\s\S]*?radiology: "नैदानिक रेडियोलॉजी"/);
    assert.match(pageSource, /ur:[\s\S]*?"internal-medicine": "طب داخلی"/);
    assert.match(pageSource, /ur:[\s\S]*?"orthopaedic-surgery": "ہڈی و جوڑ"/);
    assert.match(pageSource, /ur:[\s\S]*?radiology: "تشخیصی ریڈیولوجی"/);
  });

  it("uses localized footer specialty paths and benchmark details", () => {
    const footer = firstBetween(pageSource, "<footer", "</footer>");

    assert.match(pageSource, /localizedAttendingPathFor\(/);
    assert.match(pageSource, /localizedPathCaveatFor\(/);
    assert.match(pageSource, /benchmarkDetailFor\(/);
    assert.doesNotMatch(
      pageSource,
      /const selectedSpecialtyPath =\s*selectedSpecialty\.attendingPaths\[specialtyContentLocale\]/,
    );
    assert.doesNotMatch(
      pageSource,
      /benchmark\.details\?\.\[specialtyContentLocale\]/,
    );
    assert.match(footer, /<h2>\s*<button[\s\S]*aria-expanded=\{sourcesOpen\}[\s\S]*aria-controls="sources-details"/);
    assert.match(footer, /<span className="text-lg font-semibold text-slate-950">\s*\{copy\.footerTitle\}/);
    assert.match(footer, /<div\s+id="sources-details"/);
    assert.doesNotMatch(footer, /<button[\s\S]*<h2/);
  });
});
