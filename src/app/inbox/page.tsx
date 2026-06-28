import Link from "next/link";
import { getEmails } from "@/lib/email";
import InboxClient from "./InboxClient";

export default async function InboxPage() {
  const emails = await getEmails();

  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="text-base font-semibold tracking-tight">
            Triage<span className="text-blue-600">.</span>
          </Link>
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <span className="hidden sm:inline">support@northwind-saas.example</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-xs font-medium text-white">
              N
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">Inbox triage</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Sorted by the triage engine — prioritized, categorized, and ready to action.
          </p>
        </div>

        <InboxClient emails={emails} />
      </div>
    </div>
  );
}
