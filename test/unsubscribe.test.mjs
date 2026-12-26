import test from "node:test";
import assert from "node:assert/strict";
import { unsubscribe } from "../src/lib/unsubscribe.ts";

const endpoint = "https://api.nascente.app/v1/research/unsubscribe";

test("confirms directly with the API without cookies or a referrer", async (t) => {
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(String(url), endpoint + "?u=id&s=signed");
    assert.equal(options.method, "POST");
    assert.equal(options.credentials, "omit");
    assert.equal(options.redirect, "error");
    assert.equal(options.referrerPolicy, "no-referrer");
    return Response.json({ unsubscribed: true });
  });
  assert.equal(await unsubscribe(endpoint, "id", "signed"), "success");
});

test("distinguishes invalid links from temporary failures", async (t) => {
  const mock = t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 400 }));
  assert.equal(await unsubscribe(endpoint, "id", "bad"), "invalid");
  mock.mock.mockImplementation(async () => new Response(null, { status: 503 }));
  assert.equal(await unsubscribe(endpoint, "id", "signed"), "error");
  mock.mock.mockImplementation(async () => Response.json({}));
  assert.equal(await unsubscribe(endpoint, "id", "signed"), "error");
  mock.mock.mockImplementation(async () => { throw new Error("offline"); });
  assert.equal(await unsubscribe(endpoint, "id", "signed"), "error");
  assert.equal(await unsubscribe(undefined, "id", "signed"), "error");
  assert.equal(mock.mock.callCount(), 4);
});
