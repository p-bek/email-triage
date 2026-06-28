import { promises as fs } from "fs";
import path from "path";
import { db, schema } from "./index";
import type { EmailDataset } from "../lib/email";
import type { NewEmailRow } from "./schema";

async function main() {
  const filePath = path.join(process.cwd(), "data", "sample-emails.json");
  const raw = await fs.readFile(filePath, "utf-8");
  const dataset = JSON.parse(raw) as EmailDataset;

  const rows: NewEmailRow[] = dataset.emails.map((e) => ({
    id: e.id,
    threadId: e.threadId,
    fromName: e.from.name,
    fromEmail: e.from.email,
    to: e.to,
    cc: e.cc,
    subject: e.subject,
    body: e.body,
    receivedAt: e.receivedAt,
    hasAttachments: e.hasAttachments,
    attachments: e.attachments,
    read: e.read,
    priority: e.expectedTriage.priority,
    category: e.expectedTriage.category,
    sentiment: e.expectedTriage.sentiment,
    requiresResponse: e.expectedTriage.requiresResponse,
    suggestedAction: e.expectedTriage.suggestedAction,
    slaMinutes: e.expectedTriage.slaMinutes,
    triageSource: "ground_truth",
  }));

  // Idempotent reseed: clear then insert.
  db.delete(schema.emails).run();
  db.insert(schema.emails).values(rows).run();

  console.log(`Seeded ${rows.length} emails into triage.db`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
