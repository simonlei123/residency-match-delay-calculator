import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

import ts from "typescript";

import { COPY, type InterfaceLocale } from "../lib/copy.ts";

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
  attendingRamp: ["$100", "$120", "$140"],
  benchmarkConservative: ["$140"],
} as const;

const pageSource = readFileSync(new URL("../app/page.tsx", import.meta.url), {
  encoding: "utf8",
});

const pageAst = ts.createSourceFile(
  "page.tsx",
  pageSource,
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TSX,
);

type SpecialtyZhContent = {
  id: string;
  attendingPath: string;
  pathCaveat: string | null;
  benchmarkDetails: string[];
};

function unwrapExpression(node: ts.Expression): ts.Expression {
  let current = node;
  while (ts.isAsExpression(current) || ts.isParenthesizedExpression(current)) {
    current = current.expression;
  }
  return current;
}

function propertyNameText(name: ts.PropertyName) {
  if (ts.isIdentifier(name) || ts.isStringLiteralLike(name)) {
    return name.text;
  }

  return null;
}

function stringLiteralText(node: ts.Expression | undefined) {
  const unwrapped = node ? unwrapExpression(node) : undefined;
  assert.ok(unwrapped && ts.isStringLiteralLike(unwrapped));
  return unwrapped.text;
}

function objectProperty(
  node: ts.Expression | undefined,
  propertyName: string,
) {
  const unwrapped = node ? unwrapExpression(node) : undefined;
  assert.ok(unwrapped && ts.isObjectLiteralExpression(unwrapped));

  const property = unwrapped.properties.find(
    (candidate): candidate is ts.PropertyAssignment =>
      ts.isPropertyAssignment(candidate) &&
      propertyNameText(candidate.name) === propertyName,
  );

  return property?.initializer
    ? unwrapExpression(property.initializer)
    : undefined;
}

function arrayVariable(name: string) {
  let initializer: ts.Expression | undefined;

  function visit(node: ts.Node) {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === name &&
      node.initializer
    ) {
      initializer = unwrapExpression(node.initializer);
    }

    ts.forEachChild(node, visit);
  }

  visit(pageAst);

  assert.ok(initializer && ts.isArrayLiteralExpression(initializer));
  return initializer;
}

function functionBodyText(name: string) {
  let body: ts.Block | undefined;

  function visit(node: ts.Node) {
    if (ts.isFunctionDeclaration(node) && node.name?.text === name) {
      body = node.body;
    }

    ts.forEachChild(node, visit);
  }

  visit(pageAst);

  assert.ok(body, `${name} body exists`);
  return body.getText(pageAst);
}

function extractSpecialtyZhContent(): SpecialtyZhContent[] {
  return arrayVariable("SPECIALTIES").elements.map((specialty) => {
    const id = stringLiteralText(objectProperty(specialty, "id"));
    const attendingPath = stringLiteralText(
      objectProperty(objectProperty(specialty, "attendingPaths"), "zh"),
    );
    const pathCaveat = objectProperty(specialty, "pathCaveat");
    const caveatText = pathCaveat
      ? stringLiteralText(objectProperty(objectProperty(pathCaveat, "text"), "zh"))
      : null;
    const benchmarks = objectProperty(specialty, "benchmarks");
    assert.ok(benchmarks && ts.isArrayLiteralExpression(benchmarks));
    const benchmarkDetails = benchmarks.elements.flatMap((benchmark) => {
      const details = objectProperty(benchmark, "details");
      const zhDetail = details ? objectProperty(details, "zh") : undefined;
      return zhDetail ? [stringLiteralText(zhDetail)] : [];
    });

    return {
      id,
      attendingPath,
      pathCaveat: caveatText,
      benchmarkDetails,
    };
  });
}

function extractTraditionalMedicalReplacements() {
  return arrayVariable("TRADITIONAL_MEDICAL_REPLACEMENTS").elements.map(
    (pair) => {
      assert.ok(ts.isArrayLiteralExpression(pair));
      const [from, to] = pair.elements;
      return [stringLiteralText(from), stringLiteralText(to)] as const;
    },
  );
}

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

function traditionalizeWithPageRules(text: string) {
  return extractTraditionalMedicalReplacements().reduce(
    (current, [from, to]) => current.replaceAll(from, to),
    text,
  );
}

function deriveSpecialtyStringsForTraditionalChinese() {
  return extractSpecialtyZhContent().flatMap((specialty) => [
    {
      id: specialty.id,
      kind: "attendingPath",
      text: traditionalizeWithPageRules(specialty.attendingPath),
    },
    ...(specialty.pathCaveat
      ? [
          {
            id: specialty.id,
            kind: "pathCaveat",
            text: traditionalizeWithPageRules(specialty.pathCaveat),
          },
        ]
      : []),
    ...specialty.benchmarkDetails.map((detail, index) => ({
      id: specialty.id,
      kind: `benchmarkDetail:${index}`,
      text: traditionalizeWithPageRules(detail),
    })),
  ]);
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
  it("keeps the blocklist grounded in the Simplified Chinese source content", () => {
    const sourceContent = [
      ...collectCopyStrings("zh"),
      ...extractSpecialtyZhContent().flatMap((specialty) => [
        specialty.attendingPath,
        ...(specialty.pathCaveat ? [specialty.pathCaveat] : []),
        ...specialty.benchmarkDetails,
      ]),
    ].join("\n");

    const missing = SIMPLIFIED_TO_TRADITIONAL_BLOCKLIST.filter(
      ([simplified]) => !sourceContent.includes(simplified),
    ).map(([simplified, traditional]) => `${simplified}->${traditional}`);

    assert.deepEqual(missing, []);
  });

  it("does not leak Simplified copy into zhTW or zhHK rendered strings", () => {
    for (const locale of TARGET_LOCALES) {
      assertNoSimplifiedLeaks(
        locale,
        collectCopyStrings(locale).map((text, index) => ({
          name: `copy:${index}`,
          text,
        })),
      );
    }
  });

  it("does not leak Simplified specialty content into zhTW or zhHK derived strings", () => {
    const specialtyStrings = deriveSpecialtyStringsForTraditionalChinese();

    for (const locale of TARGET_LOCALES) {
      assertNoSimplifiedLeaks(
        locale,
        specialtyStrings.map(({ id, kind, text }) => ({
          name: `${id}:${kind}`,
          text,
        })),
      );
    }
  });

  it("routes zhTW and zhHK specialty helpers through the Traditional converter", () => {
    for (const helperName of [
      "localizedAttendingPathFor",
      "localizedPathCaveatFor",
      "benchmarkDetailFor",
    ]) {
      const helperBody = functionBodyText(helperName);

      assert.match(
        helperBody,
        /interfaceLocale === "zhTW" \|\|\s*interfaceLocale === "zhHK"/,
      );
      assert.match(helperBody, /traditionalizeMedicalText\(/);
    }
  });

  it("positively covers the known zhTW copy and orthopaedics fixes", () => {
    const zhTwDelayTitle = COPY.zhTW.delayTitle(1);
    assert.match(zhTwDelayTitle, /延遲/);
    assert.doesNotMatch(zhTwDelayTitle, /延迟/);

    const orthopaedicsPath = deriveSpecialtyStringsForTraditionalChinese().find(
      (item) =>
        item.id === "orthopaedic-surgery" && item.kind === "attendingPath",
    )?.text;
    assert.ok(orthopaedicsPath);
    assert.match(orthopaedicsPath, /創傷/);
    assert.match(orthopaedicsPath, /關節/);
    assert.match(orthopaedicsPath, /診所/);
    assert.doesNotMatch(orthopaedicsPath, /创伤|运动|关节|相关|集团|诊所/);
  });
});
