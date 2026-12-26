import type { D1Database } from "@cloudflare/workers-types";
import { defaults, type Content } from "../src/shared/content/model";

export async function published(db: D1Database) {
  const row = await db
    .prepare("SELECT revision, body FROM publication WHERE id = 1")
    .first<{ revision: number; body: string | null }>();
  if (!row) throw new Error("Нет записи публикации");
  return { revision: row.revision, content: row.body ? (JSON.parse(row.body) as Content) : defaults };
}

// A second device must not silently overwrite an intervening edit.
export async function publish(db: D1Database, revision: number, content: Content) {
  const saved = await db
    .prepare(
      "UPDATE publication SET revision = revision + 1, body = ? WHERE id = 1 AND revision = ? RETURNING revision",
    )
    .bind(JSON.stringify(content), revision)
    .first<{ revision: number }>();
  return saved?.revision;
}
