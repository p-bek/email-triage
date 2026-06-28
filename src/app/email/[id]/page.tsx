import Link from "next/link";
import { notFound } from "next/navigation";
import { getEmailById, getThread } from "@/lib/email";
import {
  categoryLabel,
  formatFull,
  formatSla,
  initials,
  priorityAccent,
  priorityBadge,
  priorityLabel,
  sentimentBadge,
  sentimentLabel,
  suggestedActionLabel,
} from "@/lib/display";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function EmailDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const email = await getEmailById(id);

  if (!email) notFound();

  const thread = await getThread(email.threadId);
  const triage = email.expectedTriage;

  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900">
      <header className="sticky top-0 z-30 border-b border-zinc-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="text-base font-semibold tracking-tight">
            Triage<span className="text-blue-600">.</span>
          </Link>
          <span className="hidden text-sm text-zinc-500 sm:inline">
            support@northwind-saas.example
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <Link
          href="/inbox"
          className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-800"
        >
          <span aria-hidden>&larr;</span> Back to inbox
        </Link>

        <article className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <div className={`h-1 w-full ${priorityAccent[triage.priority]}`} aria-hidden />

          <div className="border-b border-zinc-100 px-6 py-5">
            <h1 className="text-xl font-semibold tracking-tight">{email.subject}</h1>

            <div className="mt-3 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-sm font-medium text-zinc-600">
                {initials(email.from.name)}
              </div>
              <div className="min-w-0 flex-1 text-sm">
                <div className="font-medium text-zinc-900">
                  {email.from.name}{" "}
                  <span className="font-normal text-zinc-400">
                    &lt;{email.from.email}&gt;
                  </span>
                </div>
                <div className="text-zinc-500">to {email.to.join(", ")}</div>
                {email.cc.length > 0 && (
                  <div className="text-zinc-500">cc {email.cc.join(", ")}</div>
                )}
              </div>
              <time className="shrink-0 text-xs text-zinc-400">
                {formatFull(email.receivedAt)}
              </time>
            </div>
          </div>

          {/* Triage panel */}
          <section className="border-b border-zinc-100 bg-zinc-50/60 px-6 py-4">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Triage
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${priorityBadge[triage.priority]}`}
              >
                {priorityLabel[triage.priority]} priority
              </span>
              <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 ring-1 ring-inset ring-zinc-200">
                {categoryLabel[triage.category]}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${sentimentBadge[triage.sentiment]}`}
              >
                {sentimentLabel[triage.sentiment]}
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs text-zinc-400">Suggested action</dt>
                <dd className="mt-0.5 font-medium text-zinc-800">
                  {suggestedActionLabel[triage.suggestedAction]}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-400">Needs response</dt>
                <dd className="mt-0.5 font-medium text-zinc-800">
                  {triage.requiresResponse ? "Yes" : "No"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-400">Target response time</dt>
                <dd className="mt-0.5 font-medium text-zinc-800">
                  {formatSla(triage.slaMinutes)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Body */}
          <div className="px-6 py-5">
            <p className="whitespace-pre-wrap text-sm leading-6 text-zinc-800">
              {email.body}
            </p>

            {email.hasAttachments && (
              <div className="mt-5 border-t border-zinc-100 pt-4">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Attachments
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {email.attachments.map((file) => (
                    <li
                      key={file.filename}
                      className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm"
                    >
                      <span className="text-zinc-700">{file.filename}</span>
                      <span className="text-xs text-zinc-400">
                        {formatBytes(file.sizeBytes)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>

        {/* Thread context */}
        {thread.length > 1 && (
          <section className="mt-6">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Conversation ({thread.length} messages)
            </h2>
            <ol className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
              {thread.map((message) => {
                const isCurrent = message.id === email.id;
                return (
                  <li
                    key={message.id}
                    className="border-b border-zinc-100 last:border-b-0"
                  >
                    <Link
                      href={`/email/${message.id}`}
                      className={`block px-4 py-3 hover:bg-zinc-50 ${
                        isCurrent ? "bg-zinc-50" : ""
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2 text-sm">
                        <span className="truncate font-medium text-zinc-800">
                          {message.from.name}
                          {isCurrent && (
                            <span className="ml-2 text-xs font-normal text-zinc-400">
                              (viewing)
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 text-xs text-zinc-400">
                          {formatFull(message.receivedAt)}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-zinc-500">
                        {message.body.replace(/\s+/g, " ").trim()}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}
