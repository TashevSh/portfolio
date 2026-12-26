import type { D1Database } from "@cloudflare/workers-types";
import { published } from "../../server/content";

export async function onRequestGet({ env }: { env: { DB?: D1Database } }) {
  const headers = {
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex",
    "X-Content-Type-Options": "nosniff",
  };
  if (!env.DB) return new Response(null, { status: 204, headers });
  const current = await published(env.DB);
  return current.revision ? Response.json(current, { headers }) : new Response(null, { status: 204, headers });
}
