// Tests for the script checker and the examples. Run: node test.mjs (Node 18 or newer, no dependencies).
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

import { checkScript, sentences, wordCount, WORDS_PER_SECOND } from "./skills/rules-horror-story/check.mjs";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const CHECK = here("./skills/rules-horror-story/check.mjs");
const run = (args, input, script = CHECK) => spawnSync(process.execPath, [script, ...args], { input, encoding: "utf8" });
const narration = (file) => readFileSync(here(file), "utf8").split("```text\n")[1].split("\n```")[0];
const level = (report, check) => report.results.find((r) => r.check === check)?.level;
const SETUP = "My first night at the ferry office, the manager left me four rules.\n1. At 2:10, do not answer the radio.\n2. Never open the red locker.\n3. If the bell rings twice, ring it back once.\n";
let passed = 0;
const test = (name, fn) => {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
};

test("both examples pass with no FAIL and no WARN, at their own length", () => {
  for (const [file, seconds] of [["./examples/unit-41.md", 60], ["./examples/the-last-chair.md", 75]]) {
    const text = narration(file);
    const report = checkScript(text, { seconds });
    assert.deepEqual(report.results.filter((r) => r.level !== "PASS"), [], file);
    assert.equal(report.rules, 3, file);
    assert.equal(run(["--seconds", String(seconds)], text).status, 0, file);
  }
});

test("a script with no numbered rules fails", () => {
  const report = checkScript("I worked nights at the mill.\nNobody told me anything.\n");
  assert.equal(level(report, "numbered rules"), "FAIL");
  assert.equal(run([], "I worked nights at the mill.\n").status, 1);
});

test("rules are counted as handed out; a numbered last line is the new rule, not one of them", () => {
  const text = `${SETUP}I broke rule two to let the cat out.\nIt was guarding the keys.\n4. Feed the cat at 3:00.\n`;
  const report = checkScript(text);
  assert.equal(report.rules, 3);
  assert.equal(level(report, "new rule last"), "PASS");
  assert.equal(checkScript(`${SETUP}I broke rule two.\n`).results.find((r) => r.check === "new rule last").level, "WARN");
  assert.equal(level(checkScript("I got a list.\n1. Lock up.\n2. Go home.\nI went home.\n"), "numbered rules"), "WARN");
  assert.deepEqual(sentences("Rule one: Lock the door. Then leave.\nI left. It was late."), ["Rule one: Lock the door. Then leave.", "I left.", "It was late."]);
});

test("a rule that explains itself warns, and the rule number never counts as specific", () => {
  const explained = checkScript("My first night, the manager left me rules.\n1. Never open the locker, because the thing inside will wake.\n2. Lock the gate.\n3. Turn off the lamp.\n");
  assert.equal(level(explained, "unexplained rules"), "WARN");
  assert.equal(level(explained, "specific rules"), "WARN");
  assert.equal(level(checkScript(SETUP), "specific rules"), "PASS");
});

test("the endings the form never uses fail; gore only warns", () => {
  for (const line of ["Part two tomorrow.", "The moral is to read the rules.", "Follow for more."]) {
    const report = checkScript(`${SETUP}${line}\n`);
    assert.ok(report.results.some((r) => r.level === "FAIL" && r.check === "never"), line);
  }
  const gore = checkScript(`${SETUP}There was blood on the radio.\n4. Never answer.\n`);
  assert.equal(level(gore, "implied, not shown"), "WARN");
  assert.ok(!gore.results.some((r) => r.level === "FAIL"));
});

test("pace and length: 143 words a minute, a far target warns", () => {
  assert.equal(WORDS_PER_SECOND, 143 / 60);
  const report = checkScript(`${SETUP}${"I waited by the radio. ".repeat(40)}\n`, { seconds: 60 });
  assert.equal(report.seconds, Math.round(report.words / WORDS_PER_SECOND));
  assert.equal(level(report, "length vs target"), "WARN");
  assert.equal(wordCount("At 2:10, don't answer."), 4);
});

test("bad usage exits 2, json is parseable, and the checker runs through a symlink", () => {
  assert.equal(run(["--seconds", "x"], SETUP).status, 2);
  assert.equal(run([], "   \n").status, 2);
  assert.equal(JSON.parse(run(["--json"], SETUP).stdout).rules, 3);
  const dir = mkdtempSync(join(tmpdir(), "rules-horror-"));
  try {
    const link = join(dir, "check.mjs");
    symlinkSync(CHECK, link);
    const out = run([], SETUP, link);
    assert.equal(out.status, 0);
    assert.match(out.stdout, /0 FAIL/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

console.log(`\n${passed} tests passed`);
