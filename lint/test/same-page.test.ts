import assert from "node:assert/strict";
import { test } from "node:test";
// @ts-expect-error plain JavaScript module
import { assetsOf, samePage, stripInjected } from "../same-page.mjs";

const BUILT = "https://staging.example.dev";
const LIVE = "https://live.example.dev";
const CHALLENGE = "<script>(function(){function c(){var b=a.contentDocument||a.contentWindow.document;}})();</script>";

type Site = Record<string, string | null>;

// A fake fetch: each origin maps a path to its body (null is a 404).
function fakeFetch(sites: Record<string, Site>, seen: string[] = []) {
  return async (url: string) => {
    seen.push(url);
    const { origin, pathname, search } = new URL(url);
    const body = sites[origin]?.[pathname + search];
    return {
      ok: body !== undefined && body !== null,
      text: async () => body ?? "",
      arrayBuffer: async () => Buffer.from(body ?? ""),
    };
  };
}

test("stripInjected removes Cloudflare's challenge script and nothing else", () => {
  assert.equal(stripInjected(`<p>a</p>${CHALLENGE}<p>b</p>`), "<p>a</p><p>b</p>");
  assert.equal(stripInjected("<script>let x = 1</script>"), "<script>let x = 1</script>");
});

test("assetsOf lists src and link href files of the same site, sorted and without duplicates", () => {
  const html = `<link rel="stylesheet" href="/b.css?v=1&amp;w=2"><img src="/a.png"><script src="/a.png"></script>
    <script src="https://cdn.other.com/x.js"></script><a href="/les/B1.3/">not an asset</a>`;
  assert.deepEqual(assetsOf(html, `${BUILT}/les/`), ["/a.png", "/b.css?v=1&w=2"]);
});

test("assetsOf resolves relative references against the page", () => {
  assert.deepEqual(assetsOf('<img src="plaatje.svg">', `${BUILT}/les/B1.3/`), ["/les/B1.3/plaatje.svg"]);
});

test("samePage is true for equal HTML apart from the injected script", async () => {
  const fetch = fakeFetch({
    [BUILT]: { "/": "<p>hoi</p>" },
    [LIVE]: { "/": `<p>hoi</p>${CHALLENGE}` },
  });
  assert.equal(await samePage({ path: "/", built: BUILT, live: LIVE, fetch }), true);
});

test("samePage is false when the HTML differs or a page is missing", async () => {
  const fetch = fakeFetch({ [BUILT]: { "/": "<p>a</p>", "/nieuw/": "<p>x</p>" }, [LIVE]: { "/": "<p>b</p>" } });
  assert.equal(await samePage({ path: "/", built: BUILT, live: LIVE, fetch }), false);
  assert.equal(await samePage({ path: "/nieuw/", built: BUILT, live: LIVE, fetch }), false);
});

test("samePage is false when a stylesheet changed under unchanged HTML", async () => {
  const html = '<link rel="stylesheet" href="/site.css">';
  const fetch = fakeFetch({
    [BUILT]: { "/": html, "/site.css": "a{color:red}" },
    [LIVE]: { "/": html, "/site.css": "a{color:blue}" },
  });
  assert.equal(await samePage({ path: "/", built: BUILT, live: LIVE, fetch }), false);
});

test("samePage is false when an asset is missing on one side", async () => {
  const html = '<img src="/a.png">';
  const fetch = fakeFetch({ [BUILT]: { "/": html, "/a.png": "x" }, [LIVE]: { "/": html } });
  assert.equal(await samePage({ path: "/", built: BUILT, live: LIVE, fetch }), false);
});

test("samePage compares a shared asset once and reuses the cache for the next page", async () => {
  const html = '<link rel="stylesheet" href="/site.css">';
  const seen: string[] = [];
  const fetch = fakeFetch({
    [BUILT]: { "/": html, "/b/": html, "/site.css": "x" },
    [LIVE]: { "/": html, "/b/": html, "/site.css": "x" },
  }, seen);
  const cache = new Map();
  assert.equal(await samePage({ path: "/", built: BUILT, live: LIVE, fetch, cache }), true);
  assert.equal(await samePage({ path: "/b/", built: BUILT, live: LIVE, fetch, cache }), true);
  assert.equal(seen.filter((u) => u.endsWith("/site.css")).length, 2); // once per side
});

test("samePage is false when fetch throws", async () => {
  const fetch = async () => { throw new Error("offline"); };
  assert.equal(await samePage({ path: "/", built: BUILT, live: LIVE, fetch }), false);
});
