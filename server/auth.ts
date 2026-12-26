import type { D1Database, SubtleCrypto as WorkerCrypto } from "@cloudflare/workers-types";

export type AuthEnv = {
  DB: D1Database;
  ADMIN_PIN: string;
};

const encoder = new TextEncoder();
const owner = "portfolio";
const sessionSeconds = 60 * 60;
const cookieName = "__Host-portfolio-admin";
const pinFormat = /^\d{4}$/;

function hex(bytes: Uint8Array) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function digest(token: string, env: AuthEnv) {
  // Rotating the PIN also invalidates outstanding sessions.
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(token + env.ADMIN_PIN))));
}

function cookie(token: string) {
  return `${cookieName}=${token}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${token ? sessionSeconds : 0}`;
}

async function sessionHash(request: Request, env: AuthEnv) {
  if (!pinFormat.test(env.ADMIN_PIN)) return null;
  const pair = request.headers
    .get("Cookie")
    ?.split(/;\s*/)
    .find((c) => c.startsWith(`${cookieName}=`));
  const token = pair?.slice(cookieName.length + 1);
  return token && /^[a-f0-9]{64}$/.test(token) ? digest(token, env) : null;
}

export async function hasSession(request: Request, env: AuthEnv): Promise<boolean> {
  const hash = await sessionHash(request, env);
  if (!hash) return false;
  const active = await env.DB.prepare(
    "SELECT 1 FROM admin_sessions WHERE token_hash = ? AND owner = ? AND expires_at > unixepoch()",
  )
    .bind(hash, owner)
    .first();
  return active !== null;
}

export async function login(
  env: AuthEnv,
  pin: string,
): Promise<{ cookie: string } | { error: "invalid" | "limited" }> {
  if (!pinFormat.test(env.ADMIN_PIN)) return { error: "invalid" };
  // Reserve before checking the PIN. D1 executes this batch in one transaction.
  const [, attempt] = await env.DB.batch([
    env.DB.prepare("DELETE FROM admin_attempts WHERE attempted_at <= unixepoch() - 86400"),
    env.DB.prepare(
      `
      INSERT INTO admin_attempts (owner, attempted_at)
      SELECT ?1, unixepoch()
      WHERE (SELECT count(*) FROM admin_attempts WHERE owner = ?1) < 15
        AND (SELECT count(*) FROM admin_attempts WHERE owner = ?1 AND attempted_at > unixepoch() - 900) < 5
    `,
    ).bind(owner),
  ]);
  if (attempt.meta.changes !== 1) return { error: "limited" };

  const subtle = crypto.subtle as SubtleCrypto & WorkerCrypto;
  if (
    typeof pin !== "string" ||
    !pinFormat.test(pin) ||
    !subtle.timingSafeEqual(encoder.encode(pin), encoder.encode(env.ADMIN_PIN))
  )
    return { error: "invalid" };

  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  await env.DB.batch([
    env.DB.prepare("DELETE FROM admin_attempts WHERE owner = ?").bind(owner),
    env.DB.prepare("DELETE FROM admin_sessions WHERE expires_at <= unixepoch()"),
    env.DB.prepare(
      "INSERT INTO admin_sessions (token_hash, owner, expires_at) VALUES (?, ?, unixepoch() + ?)",
    ).bind(await digest(token, env), owner, sessionSeconds),
  ]);
  return { cookie: cookie(token) };
}

export async function logout(request: Request, env: AuthEnv): Promise<string> {
  const hash = await sessionHash(request, env);
  if (hash) await env.DB.prepare("DELETE FROM admin_sessions WHERE token_hash = ?").bind(hash).run();
  return cookie("");
}
