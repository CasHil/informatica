import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { pagesIn, reportHtml } from "../compare-pages.ts";

function build(files: string[]): string {
  const dist = mkdtempSync(join(tmpdir(), "compare-"));
  for (const f of files) {
    mkdirSync(dirname(join(dist, f)), { recursive: true });
    writeFileSync(join(dist, f), "<p>x</p>");
  }
  return dist;
}

test("pagesIn turns html files into sorted page paths and ignores other files", () => {
  const dist = build(["index.html", "les/B1.3/index.html", "lesmodel.html", "style.css", "dia/B1.3/index.html"]);
  assert.deepEqual(pagesIn(dist, null), ["/", "/dia/B1.3/", "/les/B1.3/", "/lesmodel"]);
});

test("pagesIn leaves out the skipped path prefix", () => {
  const dist = build(["index.html", "dia/B1.3/index.html", "diagram/index.html"]);
  assert.deepEqual(pagesIn(dist, "/dia/"), ["/", "/diagram/"]);
});

test("reportHtml counts changed pages and shows before and after images", () => {
  const html = reportHtml("https://live.example", [{ path: "/les/B1.3/", name: "les_B1_3", isNew: false }]);
  assert.match(html, /<h1>1 page\(s\) differ from https:\/\/live\.example<\/h1>/);
  assert.match(html, /src="les_B1_3-before\.png" alt="live"/);
  assert.match(html, /src="les_B1_3-after\.png" alt="build"/);
  assert.doesNotMatch(html, /Not compared/);
});

test("reportHtml marks a new page and lists pages that could not be compared apart", () => {
  const html = reportHtml("https://live.example", [
    { path: "/nieuw/", name: "nieuw", isNew: true },
    { path: "/stuk/", notCompared: "TimeoutError: slow" },
  ]);
  assert.match(html, /\(new page\)/);
  assert.match(html, /not on the live site/);
  assert.doesNotMatch(html, /nieuw-before\.png/);
  assert.match(html, /Not compared \(1\)/);
  assert.match(html, /<li><a href="https:\/\/live\.example\/stuk\/">\/stuk\/<\/a>: TimeoutError: slow<\/li>/);
  assert.match(html, /<h1>1 page\(s\) differ/);
});
