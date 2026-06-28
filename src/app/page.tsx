import Link from "next/link";
import { getEmails } from "@/lib/email";
import {
  categoryLabel,
  initials,
  priorityAccent,
  priorityBadge,
  priorityLabel,
} from "@/lib/display";

const features = [
  {
    icon: BoltIcon,
    title: "Automatic prioritization",
    description:
      "Every email is scored urgent → low the moment it lands, so your team starts with what actually matters.",
  },
  {
    icon: TagIcon,
    title: "Category & sentiment",
    description:
      "Sales lead, billing issue, churn risk, spam — each message is classified and sentiment-tagged at a glance.",
  },
  {
    icon: RouteIcon,
    title: "Suggested actions",
    description:
      "Route to the right team, draft a reply, or quarantine. The engine recommends the next best step.",
  },
  {
    icon: ClockIcon,
    title: "SLA tracking",
    description:
      "Response-time targets per message, so nothing urgent slips past its deadline during the daily flood.",
  },
  {
    icon: StackIcon,
    title: "Built for volume",
    description:
      "Designed for inboxes handling 1,000+ emails a day with batch processing and a snappy, virtualized UI.",
  },
  {
    icon: ShieldIcon,
    title: "Spam & phishing defense",
    description:
      "Suspicious messages are automatically detected and quarantined before they reach a human.",
  },
];

const steps = [
  {
    step: "01",
    title: "Connect your inbox",
    description: "Point Triage at a mailbox — or run on local data with zero setup.",
  },
  {
    step: "02",
    title: "Engine triages each email",
    description: "Priority, category, sentiment, and a suggested action, with a confidence score.",
  },
  {
    step: "03",
    title: "Your team acts faster",
    description: "Work a sorted queue, hit SLAs, and never miss an urgent customer again.",
  },
];

export default async function LandingPage() {
  const emails = await getEmails();
  const urgent = emails.filter((e) => e.expectedTriage.priority === "urgent").length;
  const categories = new Set(emails.map((e) => e.expectedTriage.category)).size;
  const preview = emails.slice(0, 5);

  return (
    <div className="min-h-full bg-white text-zinc-900">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-zinc-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-base font-semibold tracking-tight">
            Triage<span className="text-blue-600">.</span>
          </span>
          <nav className="hidden items-center gap-8 text-sm text-zinc-600 sm:flex">
            <a href="#features" className="hover:text-zinc-900">Features</a>
            <a href="#how" className="hover:text-zinc-900">How it works</a>
            <Link href="/inbox" className="hover:text-zinc-900">Demo</Link>
          </nav>
          <Link
            href="/inbox"
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Open dashboard
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          {/* gradient backdrop */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-blue-50 via-white to-white"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[-10rem] -z-10 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl"
          />

          <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 text-center sm:pt-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-3 py-1 text-xs font-medium text-blue-700 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              AI-assisted email triage
            </span>

            <h1 className="mx-auto mt-7 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight text-zinc-900 sm:text-7xl">
              Stop drowning in
              <span className="block bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                1,000 emails a day
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl">
              Triage automatically prioritizes, categorizes, and recommends the
              next action for every message — so your support team responds to
              what matters first and never misses an SLA.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/inbox"
                className="w-full rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500 sm:w-auto"
              >
                Open the dashboard →
              </Link>
              <a
                href="#how"
                className="w-full rounded-full border border-zinc-300 bg-white px-7 py-3.5 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-400 sm:w-auto"
              >
                See how it works
              </a>
            </div>

            <p className="mt-4 text-xs text-zinc-400">
              No signup • Runs on synthetic data • Open the live demo instantly
            </p>

            {/* Product preview */}
            <div className="relative mx-auto mt-16 max-w-3xl">
              <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left shadow-2xl shadow-zinc-900/10">
                {/* faux window bar */}
                <div className="flex items-center gap-2 border-b border-zinc-100 bg-zinc-50 px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                  <span className="ml-3 text-xs text-zinc-400">
                    Inbox triage — support@northwind-saas.example
                  </span>
                </div>
                <ul className="divide-y divide-zinc-100">
                  {preview.map((email) => (
                    <li key={email.id} className="flex items-stretch">
                      <span
                        className={`w-1 shrink-0 ${priorityAccent[email.expectedTriage.priority]}`}
                      />
                      <div className="flex flex-1 items-center gap-3 px-4 py-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-[11px] font-medium text-zinc-600">
                          {initials(email.from.name)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-zinc-800">
                            {email.subject}
                          </p>
                          <p className="truncate text-xs text-zinc-400">
                            {email.from.name}
                          </p>
                        </div>
                        <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ring-inset ${priorityBadge[email.expectedTriage.priority]}`}
                          >
                            {priorityLabel[email.expectedTriage.priority]}
                          </span>
                          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600 ring-1 ring-inset ring-zinc-200">
                            {categoryLabel[email.expectedTriage.category]}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Stats band */}
        <section className="border-y border-zinc-100 bg-zinc-50">
          <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4">
            <Stat value="1,000+" label="Emails / day handled" />
            <Stat value={`${emails.length}`} label="In the live demo" />
            <Stat value={`${urgent}`} label="Auto-flagged urgent" accent="text-red-600" />
            <Stat value={`${categories}`} label="Categories detected" />
          </dl>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to clear the queue
            </h2>
            <p className="mt-4 text-lg text-zinc-600">
              The triage engine does the sorting so your team can do the
              responding.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-zinc-900/5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-inset ring-blue-100">
                    <Icon />
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-zinc-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-t border-zinc-100 bg-zinc-50 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                How it works
              </h2>
              <p className="mt-4 text-lg text-zinc-600">
                From raw inbox to a sorted, actionable queue in three steps.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {steps.map((step) => (
                <div key={step.step} className="relative">
                  <span className="text-5xl font-bold text-blue-100">
                    {step.step}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-zinc-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA band */}
        <section className="px-6 py-20">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 px-8 py-16 text-center shadow-xl">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl"
            />
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              See your inbox, triaged.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
              Jump into the live dashboard with a realistic 1,000-emails-a-day
              support inbox — no signup required.
            </p>
            <Link
              href="/inbox"
              className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition-transform hover:scale-[1.02]"
            >
              Open the dashboard →
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-zinc-400 sm:flex-row">
          <span>
            Triage<span className="text-blue-600">.</span> — a portfolio project
          </span>
          <span>Synthetic data only. No real emails.</span>
        </div>
      </footer>
    </div>
  );
}

function Stat({
  value,
  label,
  accent = "text-zinc-900",
}: {
  value: string;
  label: string;
  accent?: string;
}) {
  return (
    <div className="text-center">
      <dt className={`text-3xl font-bold sm:text-4xl ${accent}`}>{value}</dt>
      <dd className="mt-1 text-sm text-zinc-500">{label}</dd>
    </div>
  );
}

/* --- Inline icons (no external dependency) --- */

function BoltIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41 12 22l-9-9V3h10l7.59 7.59a2 2 0 0 1 0 2.82Z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </svg>
  );
}

function RouteIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M6 17V9a4 4 0 0 1 4-4h4M18 7v8a4 4 0 0 1-4 4h-4" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function StackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2 4 5v6c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V5l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
