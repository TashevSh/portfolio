import { timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
// @ts-expect-error Node 24 supplies SQLite, while this project targets Node 20 typings.
import { DatabaseSync } from "node:sqlite";
import type { TestContext } from "node:test";
import type { AuthEnv } from "../server/auth";

Object.assign(crypto.subtle, { timingSafeEqual }); // Workers extension to Web Crypto

export function fixture(t: TestContext) {
  const sqlite = new DatabaseSync(":memory:");
  t.after(() => sqlite.close());
  for (const schema of ["auth", "content"]) {
    sqlite.exec(readFileSync(new URL(`../server/${schema}.sql`, import.meta.url), "utf8"));
  }

  const DB = {
    prepare(sql: string) {
      const statement = sqlite.prepare(sql);
      let args: (string | number)[] = [];
      return {
        bind(...values: typeof args) {
          args = values;
          return this;
        },
        run() {
          return { meta: statement.run(...args) };
        },
        first() {
          return statement.get(...args) ?? null;
        },
      };
    },
    batch(statements: { run(): unknown }[]) {
      sqlite.exec("BEGIN");
      try {
        const rows = statements.map((s) => s.run());
        sqlite.exec("COMMIT");
        return rows;
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
  } as unknown as AuthEnv["DB"];

  return { sqlite, env: { DB, ADMIN_PIN: "0012" } };
}
