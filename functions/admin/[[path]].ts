import { hasSession, login, logout, type AuthEnv } from "../../server/auth";
import { publish, published } from "../../server/content";
import { editorPage, loginPage } from "../../server/pages";
import { validateContent } from "../../server/validate";

type Context = { request: Request; env: AuthEnv; next: () => Promise<Response> };
const security = {
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy":
    "default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};
const error = (status: number, message: string) => Response.json({ error: message }, { status });
const redirect = (cookie: string) =>
  new Response(null, {
    status: 303,
    headers: { Location: "/admin", "Set-Cookie": cookie },
  });

async function read(request: Request, limit: number) {
  const reader = request.body?.getReader();
  if (!reader || Number(request.headers.get("Content-Length")) > limit) return null;
  const decoder = new TextDecoder();
  let bytes = 0,
    result = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) return result + decoder.decode();
    bytes += value.byteLength;
    if (bytes > limit) {
      await reader.cancel();
      return null;
    }
    result += decoder.decode(value, { stream: true });
  }
}

async function handle({ request, env, next }: Context) {
  const url = new URL(request.url);
  const local = ["localhost", "127.0.0.1"].includes(url.hostname);
  if ((!local && url.origin !== "https://tashev.uz") || !env.DB || !/^\d{4}$/.test(env.ADMIN_PIN)) {
    return new Response(null, { status: 404 });
  }
  const path = url.pathname;
  const post = request.method === "POST";
  if (!post && request.method !== "GET") return new Response(null, { status: 405 });
  if (post && request.headers.get("Origin") !== url.origin) return error(403, "Запрос отклонён.");
  if (path === "/admin/login" && post) {
    if (!request.headers.get("Content-Type")?.startsWith("application/x-www-form-urlencoded")) {
      return new Response(null, { status: 415 });
    }
    const result = await login(env, new URLSearchParams((await read(request, 128)) ?? "").get("pin") ?? "");
    if ("cookie" in result) return redirect(result.cookie);
    const limited = result.error === "limited";
    const page = loginPage(limited ? "Слишком много попыток. Попробуйте позже." : "Неверный PIN-код.");
    return new Response(page.body, { status: limited ? 429 : 401, headers: page.headers });
  }

  const authenticated = await hasSession(request, env);
  if (!post && (path === "/admin" || path === "/admin/")) return authenticated ? editorPage() : loginPage();
  if (!authenticated) return error(401, "Войдите в редактор заново.");
  if (path === "/admin/logout" && post) return redirect(await logout(request, env));
  if (path === "/admin/content") {
    if (!post) return Response.json(await published(env.DB));
    if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json") {
      return error(415, "Ожидается JSON.");
    }
    const body = await read(request, 256 * 1024);
    if (body === null) return error(413, "Слишком большой объём текста.");
    let value;
    try {
      value = JSON.parse(body);
    } catch {
      return error(400, "Не удалось прочитать данные.");
    }
    if (!Number.isSafeInteger(value?.revision) || value.revision < 0) return error(400, "Неизвестная версия.");
    let content;
    try {
      content = validateContent(value.content);
    } catch (issue) {
      return error(422, issue instanceof Error ? issue.message : "Проверьте текст.");
    }
    const revision = await publish(env.DB, value.revision, content);
    if (!revision)
      return error(409, "Тексты изменились на другом устройстве. Скопируйте свои правки и обновите страницу.");
    return Response.json({ revision, content });
  }
  if (!post && /^\/admin\/(editor\.(css|js)|font-[\w-]+\.woff2)$/.test(path)) return next();
  return new Response(null, { status: 404 });
}

export async function onRequest(context: Context) {
  let response;
  try {
    response = await handle(context);
  } catch {
    response = error(503, "Редактор временно недоступен. Попробуйте позже.");
  }
  const result = new Response(response.body, response);
  for (const [key, value] of Object.entries(security)) result.headers.set(key, value);
  return result;
}
