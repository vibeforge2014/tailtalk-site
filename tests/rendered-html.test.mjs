import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the TailTalk Chinese product page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>TailTalk｜宠物情绪识别与互动记录<\/title>/);
  assert.match(html, /在 TestFlight 下载/);
  assert.match(html, /href="https:\/\/testflight\.apple\.com\/join\/W2Fsn6Fz"/);
  assert.match(html, /真实产品画面/);
  assert.match(html, /\/screenshots\/zh\/conversation-home\.png/);
  assert.match(html, /\/screenshots\/zh\/voice-library\.png/);
  assert.match(html, /现在通过 TestFlight 体验 TailTalk/);
  assert.doesNotMatch(html, /codex-preview|Building your site/);
});

test("server-renders the localized English download page", async () => {
  const response = await render("/en/");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Download on TestFlight/);
  assert.match(html, /Inside the app/);
  assert.match(html, /\/screenshots\/en\/guided-conversation\.png/);
  assert.match(html, /Try TailTalk now with TestFlight/);
});
