import assert from "node:assert/strict";
import test from "node:test";
import { hasSession, login, logout } from "../server/auth";
import { fixture } from "./helpers";

test("limits the whole site to five attempts per 15 minutes and fifteen per day", async (t) => {
  const { sqlite, env } = fixture(t);
  for (let interval = 0; interval < 3; interval++) {
    const attempts = await Promise.all(Array.from({ length: 5 }, () => login(env, "0000")));
    for (const result of attempts) assert.deepEqual(result, { error: "invalid" });
    assert.deepEqual(await login(env, env.ADMIN_PIN), { error: "limited" });
    sqlite.exec("UPDATE admin_attempts SET attempted_at = attempted_at - 901");
  }
  assert.deepEqual(await login(env, env.ADMIN_PIN), { error: "limited" });
  sqlite.exec("UPDATE admin_attempts SET attempted_at = attempted_at - 86401");
  assert.ok("cookie" in (await login(env, env.ADMIN_PIN)));
});

test("valid PIN clears previous failures, creates a private session and logout revokes it", async (t) => {
  const { env, sqlite } = fixture(t);
  assert.deepEqual(await login({ ...env, ADMIN_PIN: "" }, ""), { error: "invalid" });
  assert.deepEqual(await login(env, "12"), { error: "invalid" });
  const result = await login(env, env.ADMIN_PIN);
  assert.ok("cookie" in result);
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM admin_attempts").get().n, 0);
  assert.match(
    result.cookie,
    /^__Host-portfolio-admin=[0-9a-f]{64}; Path=\/; Secure; HttpOnly; SameSite=Strict; Max-Age=3600$/,
  );
  const request = new Request("https://example.test/admin", {
    headers: { Cookie: "other=1; " + result.cookie.split(";")[0] },
  });
  assert.equal(await hasSession(new Request(request.url), env), false);
  assert.equal(await hasSession(request, env), true);
  assert.equal(await hasSession(request, { ...env, ADMIN_PIN: "4321" }), false);
  assert.match(await logout(request, env), /Max-Age=0$/);
  assert.equal(await hasSession(request, env), false);
});

test("the server expires sessions even if the browser still sends a cookie", async (t) => {
  const { env, sqlite } = fixture(t);
  const result = await login(env, env.ADMIN_PIN);
  assert.ok("cookie" in result);
  const request = new Request("https://example.test/admin", {
    headers: { Cookie: result.cookie.split(";")[0] },
  });
  sqlite.exec("UPDATE admin_sessions SET expires_at = unixepoch() - 1");
  assert.equal(await hasSession(request, env), false);
});
