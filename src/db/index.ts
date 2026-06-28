import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import path from "path";
import * as schema from "./schema";

const dbPath = path.join(process.cwd(), "triage.db");
const migrationsFolder = path.join(process.cwd(), "drizzle");

// Reuse a single connection across hot reloads in dev.
const globalForDb = globalThis as unknown as {
  __sqlite?: Database.Database;
  __migrated?: boolean;
};

const sqlite = globalForDb.__sqlite ?? new Database(dbPath);
sqlite.pragma("journal_mode = WAL");
globalForDb.__sqlite = sqlite;

export const db = drizzle(sqlite, { schema });

// Ensure the schema exists before any query runs (idempotent).
if (!globalForDb.__migrated) {
  migrate(db, { migrationsFolder });
  globalForDb.__migrated = true;
}

export { schema };
