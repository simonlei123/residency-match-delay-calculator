import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { COPY, type InterfaceLocale } from "../lib/copy.ts";
import { CALCULATOR_COPY, localizedSpecialty } from "../lib/calculator-content.ts";
import { SPECIALTIES } from "../lib/specialties.ts";

const TARGET_LOCALES = ["zhTW", "zhHK"] as const;

const SIMPLIFIED_TO_TRADITIONAL_BLOCKLIST = [
  ["币", "幣"],
  ["货", "貨"],
  ["迟", "遲"],
  ["计", "計"],
  ["输", "輸"],
  ["选", "選"],
  ["择", "擇"],
  ["范", "範"],
  ["围", "圍"],
  ["击", "擊"],
  ["岁", "歲"],
  ["税", "稅"],
  ["预", "預"],
  ["损", "損"],
  ["数", "數"],
  ["据", "據"],
  ["总", "總"],
  ["来", "來"],
  ["详", "詳"],
  ["采", "採"],
  ["进", "進"],
  ["独", "獨"],
  ["业", "業"],
  ["径", "徑"],
  ["设", "設"],
  ["国", "國"],
  ["资", "資"],
  ["调", "調"],
  ["仅", "僅"],
  ["经", "經"],
  ["签", "簽"],
  ["证", "證"],
  ["续", "續"],
  ["执", "執"],
  ["轮", "輪"],
  ["试", "試"],
  ["请", "請"],
  ["划", "劃"],
  ["认", "認"],
  ["简", "簡"],
  ["长", "長"],
  ["拟", "擬"],
  ["确", "確"],
  ["结", "結"],
  ["链", "鏈"],
  ["页", "頁"],
  ["实", "實"],
  ["报", "報"],
  ["显", "顯"],
  ["样", "樣"],
  ["变", "變"],
  ["开", "開"],
  ["统", "統"],
  ["为", "為"],
  ["换", "換"],
  ["汇", "匯"],
  ["义", "義"],
  ["额", "額"],
  ["议", "議"],
  ["专", "專"],
  ["区", "區"],
  ["间", "間"],
  ["对", "對"],
  ["内", "內"],
  ["医", "醫"],
  ["门", "門"],
  ["诊", "診"],
  ["断", "斷"],
  ["础", "礎"],
  ["疗", "療"],
  ["岗", "崗"],
  ["佣", "傭"],
  ["远", "遠"],
  ["临", "臨"],
  ["术", "術"],
  ["创", "創"],
  ["伤", "傷"],
  ["运", "運"],
  ["关", "關"],
  ["团", "團"],
  ["亚", "亞"],
  ["权", "權"],
  ["异", "異"],
  ["学", "學"],
  ["于", "於"],
  ["后", "後"],
  ["营", "營"],
  ["镜", "鏡"],
  ["肿", "腫"],
  ["肤", "膚"],
  ["个", "個"],
  ["买", "買"],
  ["项", "項"],
  ["红", "紅"],
  ["终", "終"],
  ["虽", "雖"],
  ["训", "訓"],
  ["读", "讀"],
  ["与", "與"],
  ["会", "會"],
  ["让", "讓"],
  ["这", "這"],
  ["里", "裡"],
  ["际", "際"],
  ["环", "環"],
  ["护", "護"],
  ["发", "發"],
  ["验", "驗"],
  ["随", "隨"],
  ["机", "機"],
  ["组", "組"],
  ["约", "約"],
  ["儿", "兒"],
  ["妇", "婦"],
  ["产", "產"],
  ["检", "檢"],
  ["规", "規"],
] as const;

const FUNCTION_SAMPLE_ARGS = {
  matchIn: [2027],
  scenarioSummary: [3, "骨科", "在診所獨立執業"],
  matchedInstead: [2028],
  delayTitle: [1],
  yearRange: [3],
  residencyLink: ["骨科"],
  yearAfter: [4],
  postResidencyIncome: ["骨科"],
  fixedAttendingPay: ["$339,274"],
  paidYears: [3, 27, 2056],
} as const;

function collectCopyStrings(locale: InterfaceLocale) {
  const copy = COPY[locale];
  const values: string[] = [];

  for (const [key, value] of Object.entries(copy)) {
    if (typeof value === "string") {
      values.push(value);
      continue;
    }

    if (Array.isArray(value)) {
      values.push(...value.filter((item): item is string => typeof item === "string"));
      continue;
    }

    if (typeof value === "function") {
      assert.ok(
        key in FUNCTION_SAMPLE_ARGS,
        `Missing sample args for COPY.${locale}.${key}`,
      );
      const args =
        FUNCTION_SAMPLE_ARGS[key as keyof typeof FUNCTION_SAMPLE_ARGS];
      values.push(String(value(...args)));
    }
  }

  return values;
}

function assertNoSimplifiedLeaks(
  label: string,
  strings: readonly { name: string; text: string }[],
) {
  const leaks = strings.flatMap(({ name, text }) =>
    SIMPLIFIED_TO_TRADITIONAL_BLOCKLIST.flatMap(([simplified, traditional]) =>
      text.includes(simplified)
        ? [`${label}.${name}: ${simplified}->${traditional} in "${text}"`]
        : [],
    ),
  );

  assert.deepEqual(leaks, []);
}

describe("Traditional Chinese parity", () => {
  it("keeps the conversion blocklist free of duplicate characters", () => {
    const characters = SIMPLIFIED_TO_TRADITIONAL_BLOCKLIST.map(([from]) => from);
    assert.equal(new Set(characters).size, characters.length);
  });

  it("does not leak Simplified copy into common zhTW or zhHK strings", () => {
    for (const locale of TARGET_LOCALES) {
      assertNoSimplifiedLeaks(
        locale,
        collectCopyStrings(locale).map((text, index) => ({ name: `common:${index}`, text })),
      );
    }
  });

  it("does not leak Simplified copy into calculator and methodology text", () => {
    for (const locale of TARGET_LOCALES) {
      assertNoSimplifiedLeaks(
        locale,
        Object.entries(CALCULATOR_COPY[locale]).map(([name, text]) => ({ name, text })),
      );
    }
  });

  it("does not leak Simplified text into localized specialty labels or paths", () => {
    for (const locale of TARGET_LOCALES) {
      const strings = SPECIALTIES.flatMap((specialty) => {
        const content = localizedSpecialty(specialty, locale);
        return [
          { name: `${specialty.id}:label`, text: content.label },
          { name: `${specialty.id}:path`, text: content.path },
        ];
      });
      assertNoSimplifiedLeaks(locale, strings);
    }
  });

  it("preserves the known Traditional delay wording and generalist orthopaedics path", () => {
    assert.match(COPY.zhTW.delayTitle(1), /延遲/);
    assert.doesNotMatch(COPY.zhTW.delayTitle(1), /延迟/);
    const orthopaedics = SPECIALTIES.find((item) => item.id === "orthopaedic-surgery");
    assert.ok(orthopaedics);
    for (const locale of TARGET_LOCALES) {
      const { path } = localizedSpecialty(orthopaedics, locale);
      assert.match(path, /(?:一般|普通)骨科(?:醫師|醫生)/);
      assert.match(path, /5 年住院(?:醫師|醫生)(?:訓練|培訓)/);
      assert.match(path, /不.*fellowship/);
      assert.doesNotMatch(path, /创伤|运动|关节|相关|集团|诊所/);
    }
    assert.match(localizedSpecialty(orthopaedics, "zhTW").path, /次專科/);
  });
});
