import assert from "node:assert/strict";
import { test } from "node:test";
import { SUMMARY_WORDS, criteriaProblems, problems, summaryWords, withoutAdded } from "../pr-body.ts";

const body = (summary: string, extra = "") =>
  `## Summary\n\n${summary}\n\n${extra}## Evidence\n\nok\n\n## Merge Danger\n\n**Door:** two-way\n`;

const criterion = (steps: string, page = "Given /") => `## Criteria\n\n1. **It works**\n   ${page}\n${steps}\n\n`;

test("a complete description has no problems", () => {
  assert.deepEqual(problems(body("Adds a test.")), []);
});

test("missing sections are named", () => {
  assert.match(problems("## Summary\n\nx\n")[0] ?? "", /Missing "## Evidence", "## Merge Danger"/);
});

test("the Summary limit is 50 words, comments and code blocks excluded", () => {
  const words = (n: number) => Array(n).fill("word").join(" ");
  assert.equal(summaryWords(body(words(SUMMARY_WORDS))), SUMMARY_WORDS);
  assert.deepEqual(problems(body(words(SUMMARY_WORDS))), []);
  assert.match(problems(body(words(SUMMARY_WORDS + 1)))[0] ?? "", /is 51 words/);
  assert.equal(summaryWords(body(`<!-- ${words(80)} -->short\n\n\`\`\`\n${words(80)}\n\`\`\``)), 1);
});

test("a tool line is refused", () => {
  const found = problems(body("Adds a test.\n\nCo-Authored-By: Claude <noreply@anthropic.com>"));
  assert.match(found.join("\n"), /names the tool/);
});

test("the footer cloud sessions add on their own does not count", () => {
  const footer = "\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)";
  assert.equal(withoutAdded(`text${footer}`), "text");
  assert.deepEqual(problems(body("Adds a test.") + footer), []);
});

test("Criteria are only required when asked for", () => {
  assert.deepEqual(problems(body("x")), []);
  assert.match(problems(body("x"), { criteria: true })[0] ?? "", /Missing "## Criteria"/);
});

test("None with a reason is a valid Criteria section", () => {
  assert.deepEqual(criteriaProblems("## Criteria\n\nNone: only tests.\n"), []);
});

test("a criterion with a page and known steps passes", () => {
  const steps = '   - When click "Menu"\n   - Then see "Work"';
  assert.deepEqual(criteriaProblems(criterion(steps)), []);
});

test("a criterion needs a page, steps and a path starting with a slash", () => {
  const steps = '   - Then see "Work"';
  assert.match(criteriaProblems(criterion(steps, "Given work")).join(), /should be a path in the app/);
  assert.match(criteriaProblems("## Criteria\n\n1. **No page**\n   - Then see \"x\"\n").join(), /No "Given" line/);
  assert.match(criteriaProblems(criterion("")).join(), /No steps/);
});

test("steps are checked: unknown verb, missing quotes, bad wait, unknown page option", () => {
  assert.match(criteriaProblems(criterion("   - When jump")).join(), /Unknown step/);
  assert.match(criteriaProblems(criterion("   - When click Menu")).join(), /put the text in quotes/);
  assert.match(criteriaProblems(criterion("   - When wait soon")).join(), /write the wait as/);
  assert.deepEqual(criteriaProblems(criterion("   - When wait 1s")), []);
  assert.match(criteriaProblems(criterion('   - Then see "x"', "Given / (tablet)")).join(), /Unknown page option "tablet"/);
});

test("more than three criteria means split, unless allowed", () => {
  const four = [1, 2, 3, 4].map((n) => `${n}. **c${n}**\n   Given /\n   - Then see "x"\n`).join("\n");
  assert.match(criteriaProblems(`## Criteria\n\n${four}`).join(), /4 criteria/);
  assert.deepEqual(criteriaProblems(`## Criteria\n\n${four}\n<!-- doubletake: allow-more -->\n`), []);
});

test("an empty Criteria section is a problem", () => {
  assert.match(criteriaProblems("## Criteria\n\n").join(), /has no numbered criteria/);
});

const VISIBLE = criterion('   - Then see "Menu"');
const looked = (line: string, criteria = VISIBLE) =>
  problems(body("Phone menu.", criteria).replace("ok", line), { criteria: true });

test("a change visitors see needs a look that calls it ready", () => {
  const refused = ["ok", "**Fresh eyes:** looks good", "**Fresh eyes:** not ready: the menu opens late on a phone.", "**Fresh eyes:** ready.",
    "**Fresh eyes:** ready. <what was looked at, what it found, what changed>"];
  assert.deepEqual(refused.map((line) => looked(line).filter((problem) => problem.includes("called it ready yet")).length), refused.map(() => 1));
});

test("a filled look passes, also with a < in it, and a change nobody sees needs none", () => {
  assert.deepEqual(looked("**Fresh eyes:** ready. Opened the menu on a phone, nothing found."), []);
  assert.deepEqual(looked("**Fresh eyes:** ready. Looked at widths <400px, found nothing to change."), []);
  assert.deepEqual(looked("ok", "## Criteria\n\nNone: only tests.\n\n"), []);
});
