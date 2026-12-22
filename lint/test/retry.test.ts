import assert from "node:assert/strict";
import { test } from "node:test";
// @ts-expect-error plain JavaScript module
import { retryOnce, retrySyncOnce } from "../retry.mjs";

test("retryOnce returns the first result without a warning", async () => {
  const warnings: string[] = [];
  let calls = 0;
  const result = await retryOnce(async () => ++calls, "step", (m: string) => warnings.push(m));
  assert.equal(result, 1);
  assert.deepEqual(warnings, []);
});

test("retryOnce warns with the first line of the error and runs the step once more", async () => {
  const warnings: string[] = [];
  let calls = 0;
  const result = await retryOnce(async () => {
    if (++calls === 1) throw new TypeError("slow page\nsecond line");
    return "ok";
  }, "screenshot", (m: string) => warnings.push(m));
  assert.equal(result, "ok");
  assert.equal(calls, 2);
  assert.deepEqual(warnings, ["screenshot failed (TypeError: slow page); trying once more"]);
});

test("retryOnce throws the second failure and never tries a third time", async () => {
  let calls = 0;
  await assert.rejects(
    retryOnce(async () => { throw new Error(`failure ${++calls}`); }, "upload", () => {}),
    /failure 2/,
  );
  assert.equal(calls, 2);
});

test("retrySyncOnce keeps a result with exit status 0", () => {
  const warnings: string[] = [];
  let calls = 0;
  const result = retrySyncOnce(() => ({ status: 0, n: ++calls }), "build", (m: string) => warnings.push(m));
  assert.equal(result.n, 1);
  assert.deepEqual(warnings, []);
});

test("retrySyncOnce runs a failed step once more and returns the second result, even if it fails", () => {
  const warnings: string[] = [];
  let calls = 0;
  const result = retrySyncOnce(() => ({ status: 1, n: ++calls }), "build", (m: string) => warnings.push(m));
  assert.equal(calls, 2);
  assert.equal(result.n, 2);
  assert.equal(result.status, 1);
  assert.deepEqual(warnings, ["build failed (exit 1); trying once more"]);
});
