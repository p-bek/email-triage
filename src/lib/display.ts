import type {
  Category,
  Priority,
  Sentiment,
  SuggestedAction,
} from "@/lib/email";

export const priorityLabel: Record<Priority, string> = {
  urgent: "Urgent",
  high: "High",
  normal: "Normal",
  low: "Low",
};

/** Tailwind classes for a priority badge. */
export const priorityBadge: Record<Priority, string> = {
  urgent: "bg-red-100 text-red-700 ring-red-200",
  high: "bg-orange-100 text-orange-700 ring-orange-200",
  normal: "bg-blue-100 text-blue-700 ring-blue-200",
  low: "bg-zinc-100 text-zinc-600 ring-zinc-200",
};

/** Left accent bar color per priority. */
export const priorityAccent: Record<Priority, string> = {
  urgent: "bg-red-500",
  high: "bg-orange-400",
  normal: "bg-blue-400",
  low: "bg-zinc-300",
};

export const categoryLabel: Record<Category, string> = {
  support_incident: "Incident",
  support_account: "Account",
  support_howto: "How-to",
  support_data: "Data issue",
  billing: "Billing",
  sales_lead: "Sales lead",
  sales_renewal: "Renewal",
  partnership: "Partnership",
  legal_compliance: "Legal",
  feature_request: "Feature request",
  feedback_praise: "Praise",
  escalation_complaint: "Complaint",
  churn_risk: "Churn risk",
  system_alert: "System alert",
  internal: "Internal",
  newsletter: "Newsletter",
  social_notification: "Social",
  cold_outreach: "Cold outreach",
  auto_reply: "Auto-reply",
  spam_phishing: "Spam / phishing",
};

export const sentimentLabel: Record<Sentiment, string> = {
  positive: "Positive",
  neutral: "Neutral",
  negative: "Negative",
};

export const sentimentBadge: Record<Sentiment, string> = {
  positive: "bg-green-100 text-green-700 ring-green-200",
  neutral: "bg-zinc-100 text-zinc-600 ring-zinc-200",
  negative: "bg-red-100 text-red-700 ring-red-200",
};

/** Human-readable label for each suggested next action. */
export const suggestedActionLabel: Record<SuggestedAction, string> = {
  escalate_to_oncall: "Escalate to on-call",
  escalate_to_support_lead: "Escalate to support lead",
  route_to_sales: "Route to sales",
  route_to_account_manager: "Route to account manager",
  route_to_bizdev: "Route to BizDev",
  route_to_legal: "Route to legal",
  route_to_retention: "Route to retention",
  notify_customer_billing: "Notify customer (billing)",
  process_refund_review: "Review & process refund",
  resend_invoice: "Resend invoice",
  verify_identity_and_reset_2fa: "Verify identity & reset 2FA",
  investigate_rate_limits: "Investigate rate limits",
  investigate_data_integrity: "Investigate data integrity",
  send_help_article: "Send help article",
  log_to_product_board: "Log to product board",
  reply_when_available: "Reply when available",
  acknowledge_optional: "Acknowledge (optional)",
  archive: "Archive",
  suppress: "Suppress",
  quarantine: "Quarantine",
};

/** Formats an SLA duration in minutes into a friendly label. */
export function formatSla(minutes: number | null): string {
  if (minutes === null) return "No response needed";
  if (minutes < 60) return `${minutes} min`;
  if (minutes < 1440) {
    const hours = minutes / 60;
    return `${Number.isInteger(hours) ? hours : hours.toFixed(1)} hr`;
  }
  const days = minutes / 1440;
  return `${Number.isInteger(days) ? days : days.toFixed(1)} day${days === 1 ? "" : "s"}`;
}

/** Full date/time for the detail view. */
export function formatFull(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Formats an ISO timestamp into a short, locale-stable relative-ish label. */
export function formatReceived(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Initials for an avatar bubble. */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
