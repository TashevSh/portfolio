import assert from "node:assert/strict";
import test from "node:test";
import { onRequest } from "../functions/admin/[[path]]";
import { onRequestGet } from "../functions/api/content";
import { fixture } from "./helpers";

test("only a signed-in editor can publish, stale edits cannot replace the public text", async (t) => {
  const { env } = fixture(t);
  const origin = "https://localhost";
  let cookie = "";
  async function admin(path: string, body?: URLSearchParams | string) {
    const headers = new Headers({ Origin: origin, Cookie: cookie });
    if (typeof body === "string") headers.set("Content-Type", "application/json");
    const request = new Request(origin + "/admin" + path, {
      method: body === undefined ? "GET" : "POST",
      headers,
      body,
    });
    const response = await onRequest({ request, env, next: async () => new Response("Static asset") });
    assert.match(response.headers.get("X-Robots-Tag") ?? "", /noindex/);
    assert.match(response.headers.get("Cache-Control") ?? "", /no-store/);
    return response;
  }

  const guest = await (await admin("")).text();
  assert.match(guest, /action="\/admin\/login"/);
  assert.doesNotMatch(guest, /editor\.js/);
  assert.equal((await admin("/editor.js")).status, 401);
  assert.equal((await admin("/content")).status, 401);
  assert.equal((await onRequestGet({ env })).status, 204);

  const login = await admin("/login", new URLSearchParams({ pin: env.ADMIN_PIN }));
  assert.equal(login.status, 303);
  cookie = login.headers.get("Set-Cookie")!.split(";")[0];
  assert.match(await (await admin("")).text(), /editor\.js/);
  const initial = await (await admin("/content")).json();
  assert.equal(initial.revision, 0);
  const { content } = initial;
  content.home.brief = "Тестовое вступление";
  content.projects[0].description = "Тестовая карточка";
  content.studies.splay.intro = "Тестовый проект";
  content.studies.splay.chapters[1].image.side = "left";
  const saved = await admin("/content", JSON.stringify(initial));
  assert.equal(saved.status, 200);
  assert.deepEqual(await saved.json(), { revision: 1, content });

  const stale = structuredClone(initial);
  stale.content.home.brief = "Устаревшая версия";
  assert.equal((await admin("/content", JSON.stringify(stale))).status, 409);
  const live = await onRequestGet({ env });
  assert.equal(live.status, 200);
  assert.match(live.headers.get("X-Robots-Tag") ?? "", /noindex/);
  assert.deepEqual(await live.json(), { revision: 1, content });

  assert.equal((await admin("/logout", new URLSearchParams())).status, 303);
  assert.equal((await admin("/content")).status, 401);
  assert.equal((await admin("/content", JSON.stringify({ revision: 1, content }))).status, 401);
  assert.equal(await (await admin("")).text(), guest);
});
