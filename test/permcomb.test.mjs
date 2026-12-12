import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const P = require("../lib.js");

test("the factorial", () => {
  assert.equal(P.factorial(0), 1);
  assert.equal(P.factorial(1), 1);
  assert.equal(P.factorial(5), 120);
  assert.equal(P.factorial(10), 3628800);
});

test("arrangements of a selection", () => {
  assert.equal(P.permutations(5, 2), 20);
  assert.equal(P.permutations(10, 3), 720);
  assert.equal(P.permutations(5, 0), 1);
  assert.equal(P.permutations(5, 5), 120);
});

test("selections without order", () => {
  assert.equal(P.combinations(5, 2), 10);
  assert.equal(P.combinations(20, 10), 184756);
  assert.equal(P.combinations(10, 0), 1);
  assert.equal(P.combinations(5, 2), P.combinations(5, 3));
});

test("with repetition allowed", () => {
  assert.equal(P.permutationsWithRepetition(3, 2), 9);
  assert.equal(P.permutationsWithRepetition(10, 3), 1000);
  assert.equal(P.combinationsWithRepetition(3, 2), 6);
  assert.equal(P.combinationsWithRepetition(5, 3), 35);
});

test("a round table", () => {
  assert.equal(P.roundTable(1), 1);
  assert.equal(P.roundTable(4), 6);
  assert.equal(P.roundTable(5), 24);
});

test("the arrangements of a word with repeated letters", () => {
  assert.equal(P.arrangementsOfLetters("AB").total, 2);
  assert.equal(P.arrangementsOfLetters("AAB").total, 3);
  assert.equal(P.arrangementsOfLetters("MISS").total, 12);
  const s = P.arrangementsOfLetters("MISS");
  assert.equal(s.letters, 4);
  assert.deepEqual(s.repeats, [{ letter: "S", count: 2 }]);
});

test("arrangements that start with a given letter", () => {
  const r = P.fixing("MISS", { startsWith: "M" });
  assert.equal(r.count, 3);
  assert.equal(r.rest, "ISS");
  assert.equal(r.total, 12);
  const end = P.fixing("AAB", { endsWith: "B" });
  assert.equal(end.count, 1);
});

test("what it refuses, and the global for a bare page", () => {
  assert.throws(() => P.factorial(-1), /مش معروف/);
  assert.throws(() => P.factorial(2.5), /عدد صحيح/);
  assert.throws(() => P.factorial(200), /كبير جداً/);
  assert.throws(() => P.permutations(2, 3), /أكبر من عدد العناصر/);
  assert.throws(() => P.combinations(2, -1), /مش ممكن تكون سالبة/);
  assert.throws(() => P.permutationsWithRepetition(0, 2), /واحد على الأقل/);
  assert.throws(() => P.roundTable(0), /شخص واحد على الأقل/);
  assert.throws(() => P.arrangementsOfLetters(""), /فاضية/);
  assert.throws(() => P.fixing("AB", {}), /حدد/);
  assert.throws(() => P.fixing("AB", { startsWith: "Z" }), /مش في الكلمة/);

  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, String: String, Object: Object, Array: Array, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.PermComb.combinations, "function");
  assert.equal(box.PermComb.combinations(20, 10), 184756);
  assert.equal(box.PermComb.arrangementsOfLetters("MISS").total, 12);
});