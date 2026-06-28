/**
 * Email domain types + data-access layer.
 * These types also serve as the canonical taxonomy for the triage engine.
 * Data is read from SQLite (see src/db); the JSON dataset is used only for seeding.
 */

export type Priority = "urgent" | "high" | "normal" | "low";

export type Sentiment = "positive" | "neutral" | "negative";

export type Category =
  | "support_incident"
  | "support_account"
  | "support_howto"
  | "support_data"
  | "billing"
  | "sales_lead"
  | "sales_renewal"
  | "partnership"
  | "legal_compliance"
  | "feature_request"
  | "feedback_praise"
  | "escalation_complaint"
  | "churn_risk"
  | "system_alert"
  | "internal"
  | "newsletter"
  | "social_notification"
  | "cold_outreach"
  | "auto_reply"
  | "spam_phishing";

export type SuggestedAction =
  | "escalate_to_oncall"
  | "escalate_to_support_lead"
  | "route_to_sales"
  | "route_to_account_manager"
  | "route_to_bizdev"
  | "route_to_legal"
  | "route_to_retention"
  | "notify_customer_billing"
  | "process_refund_review"
  | "resend_invoice"
  | "verify_identity_and_reset_2fa"
  | "investigate_rate_limits"
  | "investigate_data_integrity"
  | "send_help_article"
  | "log_to_product_board"
  | "reply_when_available"
  | "acknowledge_optional"
  | "archive"
  | "suppress"
  | "quarantine";

export interface EmailAddress {
  name: string;
  email: string;
}

export interface Attachment {
  filename: string;
  sizeBytes: number;
  mimeType: string;
}

export interface ExpectedTriage {
  priority: Priority;
  category: Category;
  sentiment: Sentiment;
  requiresResponse: boolean;
  suggestedAction: SuggestedAction;
  slaMinutes: number | null;
}

export interface Email {
  id: string;
  threadId: string;
  from: EmailAddress;
  to: string[];
  cc: string[];
  subject: string;
  body: string;
  receivedAt: string;
  hasAttachments: boolean;
  attachments: Attachment[];
  read: boolean;
  expectedTriage: ExpectedTriage;
}

export interface EmailDataset {
  generatedAt: string;
  description: string;
  mailbox: string;
  emails: Email[];
}

// --- Data access (SQLite via Drizzle) ---

import { asc, desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import type { EmailRow } from "@/db/schema";

function rowToEmail(row: EmailRow): Email {
  return {
    id: row.id,
    threadId: row.threadId,
    from: { name: row.fromName, email: row.fromEmail },
    to: row.to,
    cc: row.cc,
    subject: row.subject,
    body: row.body,
    receivedAt: row.receivedAt,
    hasAttachments: row.hasAttachments,
    attachments: row.attachments,
    read: row.read,
    expectedTriage: {
      priority: row.priority,
      category: row.category,
      sentiment: row.sentiment,
      requiresResponse: row.requiresResponse,
      suggestedAction: row.suggestedAction,
      slaMinutes: row.slaMinutes,
    },
  };
}

/** Returns all emails, newest first. */
export async function getEmails(): Promise<Email[]> {
  const rows = db
    .select()
    .from(schema.emails)
    .orderBy(desc(schema.emails.receivedAt))
    .all();
  return rows.map(rowToEmail);
}

/** Returns a single email by id, or null if not found. */
export async function getEmailById(id: string): Promise<Email | null> {
  const row = db
    .select()
    .from(schema.emails)
    .where(eq(schema.emails.id, id))
    .get();
  return row ? rowToEmail(row) : null;
}

/**
 * Returns every email in the same thread, oldest first (conversation order),
 * including the email itself.
 */
export async function getThread(threadId: string): Promise<Email[]> {
  const rows = db
    .select()
    .from(schema.emails)
    .where(eq(schema.emails.threadId, threadId))
    .orderBy(asc(schema.emails.receivedAt))
    .all();
  return rows.map(rowToEmail);
}
