import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import type {
  Attachment,
  Category,
  Priority,
  Sentiment,
  SuggestedAction,
} from "../lib/email";

/**
 * A single email plus its triage result.
 * Arrays/objects are stored as JSON text columns (SQLite has no array type).
 */
export const emails = sqliteTable("emails", {
  id: text("id").primaryKey(),
  threadId: text("thread_id").notNull(),
  fromName: text("from_name").notNull(),
  fromEmail: text("from_email").notNull(),
  to: text("to", { mode: "json" }).$type<string[]>().notNull(),
  cc: text("cc", { mode: "json" }).$type<string[]>().notNull(),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  /** ISO 8601 timestamp. */
  receivedAt: text("received_at").notNull(),
  hasAttachments: integer("has_attachments", { mode: "boolean" }).notNull(),
  attachments: text("attachments", { mode: "json" })
    .$type<Attachment[]>()
    .notNull(),
  read: integer("read", { mode: "boolean" }).notNull().default(false),

  // --- Triage result ---
  priority: text("priority").$type<Priority>().notNull(),
  category: text("category").$type<Category>().notNull(),
  sentiment: text("sentiment").$type<Sentiment>().notNull(),
  requiresResponse: integer("requires_response", { mode: "boolean" }).notNull(),
  suggestedAction: text("suggested_action").$type<SuggestedAction>().notNull(),
  /** Target response time in minutes; null when no response is expected. */
  slaMinutes: integer("sla_minutes"),
  /** Where the triage came from: seeded ground truth, rules, or an LLM. */
  triageSource: text("triage_source", {
    enum: ["ground_truth", "rules", "llm"],
  })
    .notNull()
    .default("ground_truth"),
});

export type EmailRow = typeof emails.$inferSelect;
export type NewEmailRow = typeof emails.$inferInsert;
