"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Email, Priority } from "@/lib/email";
import {
  categoryLabel,
  formatReceived,
  initials,
  priorityAccent,
  priorityBadge,
  priorityLabel,
  sentimentBadge,
} from "@/lib/display";

type PriorityFilter = Priority | "all";
type SortKey = "newest" | "oldest" | "priority";

const priorityRank: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  normal: 2,
  low: 3,
};

const priorityTabs: { key: PriorityFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "urgent", label: "Urgent" },
  { key: "high", label: "High" },
  { key: "normal", label: "Normal" },
  { key: "low", label: "Low" },
];

export default function InboxClient({ emails }: { emails: Email[] }) {
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState<PriorityFilter>("all");
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [needsReplyOnly, setNeedsReplyOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("newest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = emails.filter((email) => {
      if (priority !== "all" && email.expectedTriage.priority !== priority)
        return false;
      if (unreadOnly && email.read) return false;
      if (needsReplyOnly && !email.expectedTriage.requiresResponse) return false;
      if (q) {
        const haystack = (
          email.subject +
          " " +
          email.from.name +
          " " +
          email.from.email +
          " " +
          email.body
        ).toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    result.sort((a, b) => {
      if (sort === "priority") {
        const diff =
          priorityRank[a.expectedTriage.priority] -
          priorityRank[b.expectedTriage.priority];
        if (diff !== 0) return diff;
      }
      const ta = new Date(a.receivedAt).getTime();
      const tb = new Date(b.receivedAt).getTime();
      return sort === "oldest" ? ta - tb : tb - ta;
    });

    return result;
  }, [emails, query, priority, unreadOnly, needsReplyOnly, sort]);

  const counts = useMemo(
    () => ({
      total: emails.length,
      unread: emails.filter((e) => !e.read).length,
      urgent: emails.filter((e) => e.expectedTriage.priority === "urgent").length,
      needsReply: emails.filter((e) => e.expectedTriage.requiresResponse).length,
    }),
    [emails]
  );

  return (
    <>
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Total" value={counts.total} />
        <StatCard label="Unread" value={counts.unread} />
        <StatCard label="Urgent" value={counts.urgent} accent="text-red-600" dot="bg-red-500" />
        <StatCard label="Needs reply" value={counts.needsReply} />
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search subject, sender, or body…"
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm text-zinc-800 placeholder:text-zinc-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="priority">Priority</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Priority segmented control */}
          <div className="flex rounded-lg border border-zinc-200 bg-white p-0.5">
            {priorityTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setPriority(tab.key)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  priority === tab.key
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick toggles */}
          <FilterChip active={unreadOnly} onClick={() => setUnreadOnly((v) => !v)}>
            Unread
          </FilterChip>
          <FilterChip
            active={needsReplyOnly}
            onClick={() => setNeedsReplyOnly((v) => !v)}
          >
            Needs reply
          </FilterChip>
        </div>
      </div>

      {/* Result count */}
      <p className="mt-4 text-xs text-zinc-400">
        Showing {filtered.length} of {emails.length} emails
      </p>

      {/* List */}
      <ul className="mt-2 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        {filtered.length === 0 && (
          <li className="px-4 py-12 text-center text-sm text-zinc-400">
            No emails match your filters.
          </li>
        )}
        {filtered.map((email) => (
          <li key={email.id} className="border-b border-zinc-100 last:border-b-0">
            <Link
              href={`/email/${email.id}`}
              className="flex items-stretch gap-0 hover:bg-zinc-50"
            >
              <span
                className={`w-1 shrink-0 ${priorityAccent[email.expectedTriage.priority]}`}
                aria-hidden
              />
              <div className="flex flex-1 items-start gap-3 px-4 py-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-xs font-medium text-zinc-600">
                  {initials(email.from.name)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={`flex items-center gap-2 truncate text-sm ${
                        email.read ? "text-zinc-600" : "font-semibold text-zinc-900"
                      }`}
                    >
                      {!email.read && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      )}
                      {email.from.name}
                    </span>
                    <span className="shrink-0 text-xs text-zinc-400">
                      {formatReceived(email.receivedAt)}
                    </span>
                  </div>

                  <p
                    className={`mt-0.5 truncate text-sm ${
                      email.read ? "text-zinc-500" : "text-zinc-800"
                    }`}
                  >
                    {email.subject}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-zinc-400">
                    {email.body.replace(/\s+/g, " ").trim()}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${
                        priorityBadge[email.expectedTriage.priority]
                      }`}
                    >
                      {priorityLabel[email.expectedTriage.priority]}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 ring-1 ring-inset ring-zinc-200">
                      {categoryLabel[email.expectedTriage.category]}
                    </span>
                    <span
                      className={`inline-flex h-2 w-2 rounded-full ${sentimentBadge[email.expectedTriage.sentiment].split(" ")[0]}`}
                      title={`Sentiment: ${email.expectedTriage.sentiment}`}
                    />
                    {email.hasAttachments && (
                      <span className="text-[11px] text-zinc-400">
                        {email.attachments.length} attachment
                        {email.attachments.length === 1 ? "" : "s"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function StatCard({
  label,
  value,
  accent = "text-zinc-900",
  dot,
}: {
  label: string;
  value: number;
  accent?: string;
  dot?: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-sm">
      <div className="flex items-center gap-1.5">
        {dot && <span className={`h-2 w-2 rounded-full ${dot}`} />}
        <span className="text-xs text-zinc-500">{label}</span>
      </div>
      <div className={`mt-1 text-2xl font-semibold ${accent}`}>{value}</div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? "border-blue-200 bg-blue-50 text-blue-700"
          : "border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900"
      }`}
    >
      {children}
    </button>
  );
}
