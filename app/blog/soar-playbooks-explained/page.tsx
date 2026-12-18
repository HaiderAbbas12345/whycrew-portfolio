import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleShell, type TocEntry } from "@/components/blog/article-shell";
import { DataTable, H2, Numbered, P, QuickAnswer, Strong } from "@/components/blog/prose";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/ui/faq";
import { breadcrumbLd, faqLd, type Faq } from "@/lib/jsonld";
import { breadcrumbLabel, postBySlug, postPath } from "@/lib/blog";
import { ROBOTS, SITE } from "@/lib/site";
import { ogImage, ogImageLd } from "@/lib/og";
import { articlePageLd, authorLd } from "@/lib/authors";

const post = postBySlug("soar-playbooks-explained")!;
const PATH = postPath(post);

export const metadata: Metadata = {
  // `absolute` keeps the title exactly as specified in the content doc — the
  // root layout's "%s | WhyCrew" template would push it past the SERP cutoff.
  title: { absolute: post.metaTitle },
  description: post.metaDescription,
  alternates: { canonical: PATH },
  robots: ROBOTS,
  openGraph: {
    type: "article",
    title: post.metaTitle,
    description: post.metaDescription,
    url: `${SITE.url}${PATH}`,
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified ?? post.datePublished,
    images: ogImage(PATH),
  },
  twitter: {
    card: "summary_large_image",
    title: post.metaTitle,
    description: post.metaDescription,
    images: ogImage(PATH),
  },
};

const TOC: TocEntry[] = [
  { id: "what-is", label: "What Is a SOAR Playbook?" },
  { id: "how-it-works", label: "How It Works" },
  { id: "vs-runbook", label: "Playbook vs Runbook vs Rule" },
  { id: "approvals", label: "What to Automate vs Approve" },
  { id: "examples", label: "17 Examples" },
  { id: "build-first", label: "What to Build First" },
  { id: "build", label: "How to Build One" },
  { id: "template", label: "Phishing Template" },
  { id: "break-down", label: "Why Playbooks Break" },
  { id: "measure", label: "Measuring Performance" },
  { id: "faq", label: "FAQ" },
];

const FAQS: Faq[] = [
  {
    q: "Can You Give a Simple Example of a SOAR Playbook?",
    a: "A phishing playbook is the classic example. When a user reports an email, it checks the links and attachments, searches every mailbox for copies and quarantines them if the email is malicious, all within seconds.",
  },
  {
    q: "What Is the Difference Between SOAR and a SOAR Playbook?",
    a: "SOAR is the platform that connects your security tools and runs automation. A playbook is one workflow inside it, built for one incident type.",
  },
  {
    q: "How Many SOAR Playbooks Does a SOC Need?",
    a: "Fewer than most teams expect. Five to ten well-owned playbooks usually cover most daily alert volume.",
  },
  {
    q: "Do SOAR Playbooks Need Coding Skills?",
    a: "Most can be built in a low-code visual editor. Teams add small scripts for unusual APIs or custom data parsing.",
  },
  {
    q: "How Long Does It Take to Build a SOAR Playbook?",
    a: "A simple enrichment playbook takes days. A phishing or containment playbook usually takes several weeks, mostly for testing and a read-only trial.",
  },
  {
    q: "What Happens When a SOAR Playbook Fails?",
    a: "A well-built playbook stops safely, alerts its owner and hands the case to an analyst. Any half-finished action is rolled back or confirmed.",
  },
];

function articleLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE.url}${PATH}#article`,
    headline: post.title,
    name: post.metaTitle,
    description: post.metaDescription,
    url: `${SITE.url}${PATH}`,
    mainEntityOfPage: articlePageLd(PATH, post),
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE.url}/#website` },
    author: authorLd(post.author),
    publisher: { "@id": `${SITE.url}/#organization` },
    image: ogImageLd(PATH),
    articleSection: post.cluster,
    keywords: post.topics.join(", "),
  };
}

/* ------------------------------------------------- page-local design blocks */

/*
 * Colour key, as in the design: accent (teal) = automation doing the work;
 * warn (amber) = a human gate or a risk; danger (red) = never automate.
 */

const EYEBROW =
  "font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent";
const MICRO =
  "block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-faint";

/** In-body link to a site route. */
function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
    >
      {children}
    </Link>
  );
}

/** Same-page jump link, used by the examples index. */
function Jump({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a
      href={`#${to}`}
      className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
    >
      {children}
    </a>
  );
}

function Meters({ items }: { items: { k: string; v: string }[] }) {
  return (
    <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line/70 bg-line/70 sm:grid-cols-4">
      {items.map((m) => (
        <div key={m.k} className="flex flex-col gap-1.5 bg-surface-2 p-3.5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-faint">
            {m.k}
          </span>
          <span className="text-[15px] font-bold tracking-tight text-bright">
            {m.v}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Diagram frame: title, optional subtitle, optional source line. */
function Diagram({
  label,
  title,
  sub,
  caption,
  inset = false,
  children,
}: {
  label: string;
  title: string;
  sub?: string;
  caption?: string;
  /** Smaller, darker frame for a diagram that sits inside an example card. */
  inset?: boolean;
  children: ReactNode;
}) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={`rounded-lg border border-line/70 ${
        inset ? "mt-4 mb-2 bg-void p-4" : "mt-8 bg-surface/50 p-4 sm:p-5"
      }`}
    >
      <p className="text-[16px] font-bold leading-snug text-bright">{title}</p>
      {sub && (
        <p className="mt-1 font-mono text-[12px] leading-relaxed text-faint">
          {sub}
        </p>
      )}
      <div className={sub ? "mt-4" : "mt-3"}>{children}</div>
      {caption && (
        <figcaption className="mt-3.5 font-mono text-[11.5px] leading-relaxed text-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

const ANATOMY = [
  { t: "Trigger", d: "SIEM alert, EDR detection, reported email, schedule", safe: false },
  { t: "Enrichment", d: "threat intel, sandbox, user and device context", safe: false },
  { t: "Decision logic", d: "branch on hash, domain age, host type", safe: false },
  { t: "Actions", d: "quarantine, isolate, block, revoke, ticket", safe: false },
  { t: "Approval gate", d: "a named analyst signs off on risky steps", safe: true },
  { t: "Handoff and audit", d: "close or escalate; every step saved", safe: true },
];

function Anatomy() {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-2.5 lg:grid-cols-6">
        {ANATOMY.map((a, i) => (
          <div
            key={a.t}
            className={`relative min-w-0 rounded-md border border-line/70 border-t-[3px] bg-void px-3 pt-3 pb-3.5 ${
              a.safe ? "border-t-warn" : "border-t-accent"
            }`}
          >
            <span
              aria-hidden
              className="mb-2 block font-mono text-[10.5px] font-semibold text-faint"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <b className="block text-[14px] font-semibold leading-tight text-bright">
              {a.t}
            </b>
            <span className="mt-1.5 block font-mono text-[11.5px] leading-snug text-faint">
              {a.d}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] md:grid-cols-[2fr_1fr]">
        <span className="rounded-md bg-accent/10 px-2.5 py-2 text-center text-accent">
          Does the work
        </span>
        <span className="rounded-md bg-warn/10 px-2.5 py-2 text-center text-warn">
          Makes it safe in production
        </span>
      </div>
    </>
  );
}

function Arrow() {
  return (
    <i aria-hidden className="font-mono not-italic text-accent">
      →
    </i>
  );
}

/* ------------------------------------------------------- approval matrix */

const MATRIX_COLS = [
  "Action",
  "Workstation / standard user",
  "Server / production",
  "Executive / admin",
  "MSSP client tenant",
];

const MATRIX_ROWS: [string, string[]][] = [
  ["Enrich, score, deduplicate", ["Automatic", "Automatic", "Automatic", "Automatic"]],
  ["Quarantine email, block IP or domain", ["Automatic", "Automatic", "Automatic", "Per client policy"]],
  ["Revoke sessions", ["Automatic", "Approval", "Approval", "Approval"]],
  ["Isolate a host", ["Automatic", "Approval", "Approval", "Approval"]],
  ["Disable an account", ["Approval", "Approval", "Senior approval", "Client approval"]],
  ["Delete data or rebuild a system", ["Never automatic", "Never automatic", "Never automatic", "Never automatic"]],
];

function matrixTone(v: string) {
  if (v === "Automatic") return "text-accent";
  if (v === "Never automatic") return "text-danger";
  if (v === "Per client policy") return "text-faint";
  return "text-warn";
}

function ApprovalMatrix() {
  return (
    <figure
      className="mt-6"
      role="img"
      aria-label="Approval matrix. Enrichment and scoring run automatically everywhere. Quarantine and blocking run automatically except in MSSP client tenants, which follow per-client policy. Session revocation and host isolation are automatic on standard workstations but need approval on servers, executive accounts and client tenants. Disabling an account needs approval everywhere, senior approval for executives and client approval in tenants. Deleting data or rebuilding a system is never automatic."
    >
      <div className="overflow-x-auto rounded-lg border border-line/70 bg-surface/50">
        <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-line/70 bg-surface-2/50">
              {MATRIX_COLS.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className="px-4 py-3.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-faint"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MATRIX_ROWS.map(([action, cells], ri) => (
              <tr
                key={ri}
                className="border-b border-line-soft/70 transition-colors last:border-0 hover:bg-brand/5"
              >
                <th
                  scope="row"
                  className="px-4 py-3 text-left align-top font-medium text-bright"
                >
                  {action}
                </th>
                {cells.map((v, ci) => (
                  <td key={ci} className="px-4 py-3 align-top">
                    <span className={`font-mono text-[12.5px] font-semibold ${matrixTone(v)}`}>
                      {v}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em]">
        <span className="text-accent">Automatic</span>
        <span className="text-warn">Needs approval</span>
        <span className="text-danger">Never automatic</span>
        <span className="text-faint">Per client policy</span>
      </figcaption>
    </figure>
  );
}

/* --------------------------------------------------- build-first stats */

function StatBar({
  label,
  pct,
  tone = "accent",
}: {
  label: string;
  pct: number;
  tone?: "accent" | "soft" | "warn";
}) {
  const fill =
    tone === "warn" ? "bg-warn" : tone === "soft" ? "bg-accent/65" : "bg-accent";
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[15rem_minmax(0,1fr)_2.75rem]">
      <span className="col-span-2 text-[13px] font-medium leading-snug text-bright sm:col-span-1 sm:text-[13.5px]">
        {label}
      </span>
      <span className="h-3.5 overflow-hidden rounded border border-line/70 bg-void">
        <i className={`block h-full ${fill}`} style={{ width: `${pct}%` }} />
      </span>
      <span className="text-right font-mono text-[15px] font-bold tabular-nums text-bright">
        {`${pct}%`}
      </span>
    </div>
  );
}

function BuildStats() {
  return (
    <Diagram
      label="Phishing response was automated by 52 percent of organizations in 2024. By 2025, 66 percent had at least partial automated response, but only 13 percent had automated it fully."
      title="How Far Teams Have Automated Response"
      sub="Share of organizations, industry surveys, 2024–2025"
    >
      <div className="grid gap-2.5">
        <StatBar label="Phishing response automated (2024)" pct={52} />
        <StatBar label="At least partial automated response (2025)" pct={66} tone="soft" />
        <StatBar label="Fully automated response (2025)" pct={13} tone="warn" />
      </div>
    </Diagram>
  );
}

/* ---------------------------------------------------- phishing flow diagram */

function PhishFlow() {
  const line = [
    "Reported email",
    "Extract IOCs",
    "Threat intel + sandbox",
    "Search all mailboxes",
  ];
  const outcomes = [
    {
      k: "Malicious",
      v: "Quarantine every copy, block the sender and URLs, open a case",
      cls: "border-l-danger",
      txt: "text-danger",
    },
    {
      k: "Someone clicked",
      v: "Hand off to the credential threat playbook",
      cls: "border-l-warn",
      txt: "text-warn",
    },
    {
      k: "Safe",
      v: "Close, thank the reporter, tune the filter",
      cls: "border-l-accent",
      txt: "text-accent",
    },
  ];
  const node =
    "rounded border bg-surface px-2.5 py-1.5 text-[12.5px] font-semibold leading-tight";
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {line.map((s) => (
          <span key={s} className="contents">
            <span className={`${node} border-line/70 text-bright`}>{s}</span>
            <Arrow />
          </span>
        ))}
        <span className={`${node} border-accent/50 text-accent`}>Classify</span>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {outcomes.map((o) => (
          <div
            key={o.k}
            className={`min-w-0 rounded-md border border-l-[3px] border-line/70 bg-surface px-3 py-2.5 ${o.cls}`}
          >
            <small
              className={`mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${o.txt}`}
            >
              {o.k}
            </small>
            <b className="text-[13px] font-medium leading-snug text-bright">
              {o.v}
            </b>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- examples */

/** Index that drives the jump table above the example cards. */
const EX_INDEX: [number, string, string, string, string][] = [
  [1, "Phishing response", "ex-phishing-response", "Email", "Automatic"],
  [2, "Business email compromise", "ex-bec-payment-fraud", "Email", "Gated"],
  [3, "Credential threat response", "ex-credential-threat", "Identity", "Gated for admins"],
  [4, "Impossible travel", "ex-impossible-travel", "Identity", "Gated"],
  [5, "Malicious OAuth app consent", "ex-oauth-consent", "Identity", "Gated"],
  [6, "Departing employee offboarding", "ex-offboarding", "Identity", "Auto, timed with HR"],
  [7, "Ransomware containment", "ex-ransomware-containment", "Endpoint", "Auto laptop, gated server"],
  [8, "EDR alert triage", "ex-edr-triage", "Endpoint", "Automatic"],
  [9, "Cloud policy enforcement", "ex-cloud-policy", "Cloud", "Gated for production"],
  [10, "Leaked cloud access key", "ex-leaked-key", "Cloud", "Gated for prod keys"],
  [11, "Data exfiltration", "ex-data-exfiltration", "Data", "Gated"],
  [12, "SIEM alert enrichment", "ex-siem-enrichment", "SOC operations", "Automatic"],
  [13, "Threat intel enrichment", "ex-threat-intel", "SOC operations", "Automatic"],
  [14, "Ticket hygiene and ITSM sync", "ex-ticket-hygiene", "SOC operations", "Automatic"],
  [15, "Vulnerability prioritization", "ex-vuln-prioritization", "SOC operations", "Automatic"],
  [16, "Emerging threat advisory", "ex-emerging-threat", "SOC operations", "Gated containment"],
  [17, "Compliance reporting", "ex-compliance-reporting", "SOC operations", "Auto, human sign-off"],
];

function Example({
  id,
  title,
  trigger,
  steps,
  intro,
  children,
}: {
  id: string;
  title: string;
  trigger: ReactNode;
  steps: ReactNode[];
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-lg border border-line/70 bg-surface/60 px-4 pt-1 pb-4 sm:px-6 sm:pb-5">
      <h3
        id={id}
        className="mt-5 mb-2.5 scroll-mt-28 text-[17px] font-semibold leading-snug text-bright"
      >
        {title}
      </h3>
      {intro && <p className="text-[15px] leading-[1.75] text-body">{intro}</p>}
      <p className="mt-3 flex flex-wrap items-baseline gap-2.5 text-[14.5px] leading-[1.65] text-bright">
        <span className="shrink-0 -translate-y-px rounded bg-accent px-2 py-1 font-mono text-[10px] font-semibold uppercase leading-none tracking-[0.14em] text-void">
          Trigger
        </span>
        {trigger}
      </p>
      <ol className="mt-3 mb-3.5 ml-[11px] border-l border-line">
        {steps.map((s, i) => (
          <li
            key={i}
            className="relative py-1.5 pl-6 text-[14.5px] leading-[1.65] text-body"
          >
            <span
              aria-hidden
              className="absolute top-[7px] -left-3 flex size-[22px] items-center justify-center rounded-full border border-line bg-surface-2 font-mono text-[10.5px] font-semibold text-accent"
            >
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
      {children}
    </div>
  );
}

/** The "Needs approval" and "Breaks when" lines each example closes on. */
function ExMeta({ approval, breaks }: { approval: ReactNode; breaks: ReactNode }) {
  return (
    <dl className="mt-3 grid gap-2 border-t border-line/60 pt-3 text-[14px] leading-[1.6]">
      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2.5">
        <dt className="shrink-0 pt-px font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-warn">
          Needs approval
        </dt>
        <dd className="text-body">{approval}</dd>
      </div>
      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2.5">
        <dt className="shrink-0 pt-px font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-faint">
          Breaks when
        </dt>
        <dd className="text-body">{breaks}</dd>
      </div>
    </dl>
  );
}

function ExP({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-[1.75] text-body">{children}</p>;
}

/* -------------------------------------------------- phishing playbook template */

const TEMPLATE = `# Phishing playbook template
# Replace each value with your own. The comments say what goes there.

playbook_name: phishing-response          # one incident type, named plainly
owner: email-security-lead                # the person who fixes it when it breaks

trigger:                                  # every event that starts a run
  - user_clicks_report_button
  - email_gateway_flags_message

out_of_scope:                             # alerts it should ignore
  - test_emails_from_security_team

data_it_collects:                         # each check, and the tool that runs it
  - links_and_attachments: from the email
  - reputation: threat intel
  - attachment_verdict: sandbox
  - sender_domain_age: domain lookup
  - other_copies: mailbox search

verdicts:                                 # every outcome, and the rule for each
  malicious: any check comes back bad, or sender domain is under 30 days old
  clicked: anyone opened a link
  safe: every check is clean

actions:                                  # what happens for each verdict
  malicious: [quarantine_every_copy, block_sender]
  clicked: [reset_user_password]
  safe: [close_case, thank_reporter]

needs_approval:                           # actions a person signs off, and who
  - action: password_reset_for_executives
    approver: soc-lead

if_data_is_missing:                       # what it does when a check returns nothing
  - stop_the_run
  - alert_the_owner
  - release_any_quarantine_it_started

case_record:                              # what gets saved for audit
  - every_check_verdict_action_and_approval
  - timestamps

go_live_plan:                             # how long it runs read-only, and who reviews it
  read_only_weeks: 4
  review: weekly, by the owner`;

function Template() {
  return (
    <figure className="mt-6 overflow-hidden rounded-lg border border-line/70 bg-void">
      <figcaption className="flex items-center gap-2 border-b border-line/70 bg-surface-2/50 px-4 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-faint">
        <span aria-hidden className="size-2 rounded-full bg-accent/70" />
        phishing-response.yaml
      </figcaption>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-[1.7] text-body">
        <code>{TEMPLATE}</code>
      </pre>
    </figure>
  );
}

/* ---------------------------------------------------------------- CTAs */

/** Shared frame for the inline CTA cards. */
function CtaCard({
  label,
  children,
  side,
}: {
  label: string;
  children: ReactNode;
  side: ReactNode;
}) {
  return (
    <aside
      aria-label={label}
      className="relative mt-10 grid items-center gap-6 rounded-lg border border-accent/30 bg-gradient-to-br from-accent/8 via-surface/60 to-surface/60 p-6 sm:p-7 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
    >
      <span aria-hidden className="absolute -top-px left-7 h-0.5 w-14 bg-accent" />
      <div className="min-w-0">{children}</div>
      {side}
    </aside>
  );
}

function CtaHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <p className={EYEBROW}>{eyebrow}</p>
      <h3 className="mt-3 text-[1.4rem] font-semibold leading-tight tracking-tight text-bright">
        {title}
      </h3>
    </>
  );
}

function CtaBody({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 text-[14.5px] leading-relaxed text-body">{children}</p>
  );
}

const FIRST_PLAYBOOKS = [
  ["01 Phishing response", "automate"],
  ["02 SIEM enrichment", "automate"],
  ["03 Threat intel enrichment", "automate"],
  ["04 Ticket hygiene", "automate"],
  ["05 Ransomware containment", "gated"],
];

function FirstPlaybooks() {
  return (
    <div
      aria-label="Suggested first playbooks"
      className="min-w-0 rounded-md border border-line/70 bg-void p-4 font-mono text-[12.5px] leading-snug"
    >
      <p className="pb-1.5 text-[10.5px] uppercase tracking-[0.14em] text-faint">
        Good playbooks to build first
      </p>
      {FIRST_PLAYBOOKS.map(([k, v]) => (
        <p key={k} className="flex items-baseline gap-2 py-1 text-body">
          <span className="whitespace-nowrap">{k}</span>
          <i
            aria-hidden
            className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-line"
          />
          <span
            className={`whitespace-nowrap ${
              v === "automate" ? "text-accent" : "text-bright"
            }`}
          >
            {v}
          </span>
        </p>
      ))}
    </div>
  );
}

function Tenants() {
  return (
    <div
      role="img"
      aria-label="A central versioned playbook library applies per-client settings at runtime; each client runs in its own lane with its own SLA tier and audit log."
      className="grid min-w-0 gap-2 rounded-md border border-line/70 bg-void p-3.5"
    >
      <div className="rounded border border-accent/45 bg-gradient-to-br from-accent/18 to-accent/5 p-2.5 text-center">
        <small className={`${MICRO} text-accent`}>Core library</small>
        <b className="text-[14px] font-semibold text-bright">
          Versioned and tested once
        </b>
      </div>
      <div className="py-1 text-center font-mono text-[11px] leading-snug text-faint">
        <span aria-hidden className="text-accent">
          ↓{"  "}
        </span>
        per-client settings applied at runtime
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          ["Client A", "Tier 1 SLA"],
          ["Client B", "Tier 2 SLA"],
          ["Client C", "Tier 3 SLA"],
        ].map(([c, t]) => (
          <div
            key={c}
            className="flex min-w-0 flex-col gap-0.5 rounded border border-dashed border-line p-2 text-center"
          >
            <b className="text-[13px] font-semibold text-bright">{c}</b>
            <span className="font-mono text-[10.5px] leading-snug text-faint">
              {t}
            </span>
            <span className="font-mono text-[10.5px] leading-snug text-faint">
              own audit log
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- page */

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(FAQS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: breadcrumbLabel(post.slug), path: PATH },
            ])
          ),
        }}
      />

      <ArticleShell
        post={post}
        toc={TOC}
        notes={["Stats checked December 2026"]}
      >
        <QuickAnswer block>
          <p className="text-[16.5px] leading-[1.7] text-body">
            A SOAR playbook is a predefined, automated workflow inside a SOAR
            platform that responds to a security alert or incident. When a
            trigger fires, it enriches the alert with context, applies decision
            logic, runs response actions across your tools, pauses for approval
            on risky steps and hands the case to an analyst with a full audit
            trail.
          </p>
          <Meters
            items={[
              { k: "Runs on", v: "A trigger" },
              { k: "Does", v: "Enrich · decide · act" },
              { k: "Pauses for", v: "Approval gates" },
              { k: "Leaves", v: "An audit trail" },
            ]}
          />
        </QuickAnswer>

        <H2 id="what-is">What Is a SOAR Playbook?</H2>
        <P>
          A SOAR playbook is your incident response checklist turned into a
          workflow that runs by itself. The SOAR platform connects your SIEM,
          EDR, email security, identity provider and ticketing tools. Each
          playbook is one workflow inside that platform, built for one incident
          type such as phishing or ransomware.
        </P>

        <H2 id="how-it-works">How a SOAR Playbook Works</H2>
        <P>Every SOAR playbook moves an alert through six parts.</P>
        <Numbered
          items={[
            <>
              <Strong>Trigger.</Strong> A SIEM alert, EDR detection, identity
              warning, reported email or schedule starts the run.
            </>,
            <>
              <Strong>Enrichment.</Strong> The playbook checks IPs, domains,
              URLs and hashes against threat intelligence, sandboxes
              attachments and pulls user and device context.
            </>,
            <>
              <Strong>Decision logic.</Strong> Branches pick the path based on
              what enrichment found, such as a known-bad hash or a sender
              domain under 30 days old.
            </>,
            <>
              <Strong>Actions.</Strong> Integrations quarantine email, isolate
              hosts, block IPs, revoke sessions or open tickets, and each action
              has a tested undo.
            </>,
            <>
              <Strong>Approval gate.</Strong> Before any step that could disrupt
              the business, the playbook stops and waits for a named analyst.
            </>,
            <>
              <Strong>Handoff and audit trail.</Strong> The playbook closes the
              case or escalates it, and saves every step, input, output and
              approval.
            </>,
          ]}
        />
        <Diagram
          label="Anatomy of a SOAR playbook: trigger, enrichment, decision logic and actions do the work; the approval gate and the handoff and audit trail make it safe to run in production."
          title="Anatomy of a SOAR Playbook"
          sub="Six parts, from the alert that starts it to the record it leaves"
        >
          <Anatomy />
        </Diagram>
        <P>
          An escalated case should reach the analyst with the alert, every
          enrichment result, the branch taken, each action and its result, and a
          suggested next step. If the analyst has to repeat a lookup the
          playbook already ran, the handoff needs work.
        </P>

        <H2 id="vs-runbook">SOAR Playbook vs Runbook vs Automation Rule</H2>
        <P>
          A runbook tells a person how to do one task. A playbook handles a
          whole incident type with decisions, approvals and automated actions.
          An automation rule does one thing when one condition matches.
        </P>
        <DataTable
          head={["Terms", "Automation rule", "Runbook", "SOAR playbook"]}
          highlightCol={3}
          rows={[
            ["Scope", "One action", "One task", "A whole incident type"],
            ["Logic", "One condition", "Linear steps", "Branching decisions"],
            ["Run by", "One tool", "A person or script", "The SOAR platform, with people at approval gates"],
            ["Example", "Delete email from a blocked sender", "Reset a user's MFA", "Handle a reported phishing email end to end"],
          ]}
        />
        <P>
          Some teams and platforms swap the words runbook and playbook. Agree on
          one meaning inside your team.
        </P>

        <H2 id="approvals">
          Which Steps Run Automatically and Which Need Approval
        </H2>
        <P>
          Reversible, low-risk actions run on their own. Anything that can stop
          a business process, lock out a senior user or touch a client&apos;s
          environment waits for a person.
        </P>
        <ApprovalMatrix />
        <P>
          Run every new playbook in read-only mode for two to four weeks before
          it takes any action.
        </P>

        <H2 id="examples">17 SOAR Playbook Examples to Boost Incident Response</H2>
        <P>
          These 17 SOAR playbook examples come from builds for SOC and MSSP
          teams. Each shows the trigger, the steps in order, what needs approval
          and the most common way it breaks. Adjust the tools and thresholds to
          your stack.
        </P>
        <DataTable
          head={["#", "Playbook", "Area", "Mode"]}
          rows={EX_INDEX.map(([n, name, id, area, mode]) => [
            String(n),
            <Jump key={id} to={id}>
              {name}
            </Jump>,
            area,
            mode,
          ])}
        />

        <div className="mt-6 grid gap-3.5">
          <Example
            id="ex-phishing-response"
            title="1. Phishing Response Playbook"
            trigger="a user reports an email, or the email gateway flags one."
            steps={[
              "Extract URLs, attachments, sender, reply-to and sending IPs.",
              "Check them against threat intelligence, check the domain's age and sandbox attachments.",
              "Search every mailbox for the same message.",
              "If malicious, quarantine every copy, block the sender and URLs, and open a case.",
              "If anyone clicked, run the credential threat playbook. If safe, close it and thank the reporter.",
            ]}
          >
            <Diagram
              inset
              label="Phishing response flow: reported email, extract indicators, threat intel and sandbox, search all mailboxes, classify. Malicious leads to quarantine, block and a case. Clicked hands off to the credential threat playbook. Safe leads to close and tune the filter."
              title="The Phishing Playbook as a Flow"
            >
              <PhishFlow />
            </Diagram>
            <ExMeta
              approval="Nothing for standard users, because quarantine is easy to undo."
              breaks="Links turn malicious after delivery. Recheck delivered URLs after 24 hours."
            />
            <ExP>
              Across WhyCrew client deployments, this playbook cut phishing
              response time from 45 to 90 minutes down to under 5 minutes.
            </ExP>
          </Example>

          <Example
            id="ex-bec-payment-fraud"
            title="2. Business Email Compromise and Payment Fraud Playbook"
            trigger="a finance user reports a payment request, or a vendor thread asks to change bank details."
            steps={[
              "Compare the sender domain with your vendor list to catch lookalikes and new domains.",
              "Check the finance mailbox for new forwarding rules and unusual sign-ins.",
              "Search other finance mailboxes for the same sender or bank account number.",
              "If a payment is pending, open a P1 case and send a hold request to the finance lead.",
            ]}
          >
            <ExMeta
              approval="Any contact with the bank and any action on a finance executive's account."
              breaks="A real vendor changes bank details. Require a call-back on a known number before release."
            />
          </Example>

          <Example
            id="ex-credential-threat"
            title="3. Credential Threat Response Playbook"
            trigger="brute force, password spray, repeated MFA push denials or leaked credentials."
            steps={[
              "Identify the attack pattern and check the source against threat intelligence.",
              "Check whether any sign-in succeeded.",
              "If none did, block the source and pattern and watch the accounts.",
              "If one did, revoke all sessions, force a password reset and re-register MFA.",
              "Look for follow-on activity such as new inbox rules or OAuth grants.",
            ]}
          >
            <ExMeta
              approval="Disabling an admin or executive account."
              breaks="Spray comes from residential proxies with fresh IPs. Block on the sign-in pattern, not only the IP."
            />
          </Example>

          <Example
            id="ex-impossible-travel"
            title="4. Impossible Travel Playbook"
            trigger="sign-ins for one user from two distant places within a short window."
            steps={[
              "Rule out company offices and VPN exit points.",
              "Compare MFA result, device and browser for both sign-ins.",
              "Ask the user to confirm the activity.",
              "If the user denies it or doesn't reply in time, revoke sessions and run the credential threat playbook.",
            ]}
          >
            <ExMeta
              approval="Session revocation for executives."
              breaks="VPN and mobile networks skew locations. Keep the VPN exit list current."
            />
          </Example>

          <Example
            id="ex-oauth-consent"
            title="5. Malicious OAuth App Consent Playbook"
            trigger="a user approves a third-party app that can read mail or files."
            steps={[
              "Check the app's publisher, verification status and requested permissions.",
              "Count how many users approved it and check its domains against threat intelligence.",
              "If risky, revoke consent and tokens for all users and block the app.",
              "Review what the app accessed since approval.",
            ]}
          >
            <ExMeta
              approval="Blocking an app many staff use for work."
              breaks="Teams adopt new tools fast. Keep an approved app list."
            />
          </Example>

          <Example
            id="ex-offboarding"
            title="6. Departing Employee Offboarding Playbook"
            trigger="HR records a resignation or termination."
            steps={[
              "On notice, watch the user's data movement more closely.",
              "On the last day, disable the account and revoke sessions, tokens and MFA devices.",
              "Remove group memberships and admin roles.",
              "Move mailbox and file ownership to the manager and rotate shared secrets.",
            ]}
          >
            <ExMeta
              approval="Same-day removal of an admin, timed with HR."
              breaks="HR updates arrive late. Match active accounts against HR records every week."
            />
          </Example>

          <Example
            id="ex-ransomware-containment"
            title="7. Ransomware Containment Playbook"
            trigger="a malware alert from EDR or the SIEM."
            steps={[
              "Pull the process tree and signs of lateral movement.",
              "Isolate the laptop and capture memory in the same action.",
              "Block command-and-control IPs and domains at the firewall.",
              "Open a P1 case and alert the incident lead and system owner.",
              "Start a backup integrity check for affected systems.",
            ]}
          >
            <ExMeta
              approval="Isolating a server or production system."
              breaks="The EDR agent is offline. Fall back to blocking the host at the network."
            />
          </Example>

          <Example
            id="ex-edr-triage"
            title="8. EDR Alert Triage Playbook"
            trigger="any EDR alert."
            steps={[
              "Check the file hash against threat intelligence and your allow list.",
              "Add device owner, criticality and 72 hours of related SIEM activity.",
              "Score the alert and auto-close known benign activity with a reason.",
              "Send high scores to the ransomware playbook.",
            ]}
          >
            <ExMeta
              approval="Nothing for scoring and closing."
              breaks="The allow list goes stale. Expire entries after 90 days."
            />
          </Example>

          <Example
            id="ex-cloud-policy"
            title="9. Cloud Policy Enforcement Playbook"
            trigger="a cloud posture tool flags a misconfiguration, such as a public storage bucket."
            steps={[
              "Find the owner from resource tags and check for sensitive data.",
              "Revert the resource to the secure baseline.",
              "Log the violation and tell the owning team what changed.",
            ]}
          >
            <ExMeta
              approval="Changes to production resources."
              breaks="A resource is public on purpose. Use exception tags with an expiry date."
            />
          </Example>

          <Example
            id="ex-leaked-key"
            title="10. Leaked Cloud Access Key Playbook"
            trigger="a secret scanner finds a key in public code, or a key starts making unusual API calls."
            steps={[
              "Find the key's owner, service and permissions.",
              "Review its recent activity for new regions, resources or large data reads.",
              "Deactivate the key and issue a new one from the secrets vault.",
              "Look for persistence such as new users, roles or compute instances.",
            ]}
          >
            <ExMeta
              approval="Keys that a production service depends on."
              breaks="Keys have no owner tag. Enforce owner tags and one key per service."
            />
          </Example>

          <Example
            id="ex-data-exfiltration"
            title="11. Data Exfiltration Playbook"
            trigger="a DLP alert, an unusual upload to personal storage or a mass download."
            steps={[
              "Check the user's role, HR status and the data's classification.",
              "Compare the volume with the user's 30-day baseline.",
              "If the risk is high, block the destination and revoke sharing links.",
              "Preserve the file list and access logs, and open a case for HR and legal.",
            ]}
          >
            <ExMeta
              approval="Any action on the user's account."
              breaks="Backups and migrations move large volumes. Keep an allow list of approved transfers."
            />
          </Example>

          <Example
            id="ex-siem-enrichment"
            title="12. SIEM Alert Enrichment Playbook"
            trigger="any SIEM alert above a set severity."
            steps={[
              "Add user role, device owner, asset value and recent sign-ins.",
              "Check the source IP against threat intelligence and location data.",
              "Find related alerts on the same user or host over 72 hours.",
              "Score the alert, auto-close low scores and escalate high ones.",
            ]}
          >
            <ExMeta
              approval="Nothing, because the playbook only reads and routes."
              breaks="The asset list is out of date. Treat unknown assets as high value."
            />
            <ExP>
              Across WhyCrew client deployments, this playbook saved 15 to 20
              minutes of manual lookups per alert.
            </ExP>
          </Example>

          <Example
            id="ex-threat-intel"
            title="13. Threat Intel Enrichment Playbook"
            trigger="any alert with an IP, domain, file hash or URL."
            steps={[
              "Query your threat intelligence sources for each indicator.",
              "For domains, add registration age, DNS records and lookalike checks against your brand.",
              "Write the verdicts onto the alert and raise severity for clear threats.",
              "Mark indicators found nowhere as unknown, never safe.",
            ]}
          >
            <ExMeta
              approval="Nothing."
              breaks="Intel APIs hit rate limits during alert spikes. Cache recent lookups."
            />
          </Example>

          <Example
            id="ex-ticket-hygiene"
            title="14. Ticket Hygiene and ITSM Sync Playbook"
            trigger="a new alert or case, or a ticket status change in the ITSM tool."
            steps={[
              "Merge duplicate alerts on the same user, host or indicator into one case.",
              "Set severity and SLA, then route the case to the right queue or client.",
              "Keep the ITSM ticket and the case in sync both ways.",
              "Require a closure reason and send false-positive reasons to detection engineers.",
            ]}
          >
            <ExMeta
              approval="Nothing."
              breaks="Sync loops create duplicate tickets. Use one shared ticket ID on both sides."
            />
          </Example>

          <Example
            id="ex-vuln-prioritization"
            title="15. Vulnerability Prioritization Playbook"
            trigger="a scanner reports a new critical finding, or a new CVE is published."
            steps={[
              "Check whether the CVE is being exploited in the wild.",
              "Check whether the asset faces the internet, how critical it is and who owns it.",
              "Open a ticket for the owning team with a deadline, and escalate if it slips.",
            ]}
          >
            <ExMeta
              approval="Nothing, since patching stays with the owning team."
              breaks="Assets have no owner. Route untagged findings to a default queue."
            />
          </Example>

          <Example
            id="ex-emerging-threat"
            title="16. Emerging Threat Advisory Playbook"
            trigger="a new advisory or zero-day that affects software you run."
            steps={[
              "Find which assets run the affected version.",
              "Hunt for the advisory's indicators across SIEM, EDR and cloud logs.",
              "Open a case for each confirmed hit and block the indicators.",
              "Turn the hunt queries into lasting detection rules.",
            ]}
          >
            <ExMeta
              approval="Containment on confirmed hits, following the matrix above."
              breaks="Advisory indicators go stale within days. Age them out and keep the behavior-based detections."
            />
          </Example>

          <Example
            id="ex-compliance-reporting"
            title="17. Compliance Reporting Playbook"
            trigger="a case closes, or a reporting deadline approaches."
            steps={[
              "Collect the case timeline, actions and approvals.",
              "Check the response against SLA and regulatory deadlines.",
              <>
                Draft the report in the format the regulation expects, such as{" "}
                <A href="/blog/siem-nis2-dora-compliance">NIS2 or DORA</A>{" "}
                incident reporting.
              </>,
            ]}
          >
            <ExMeta
              approval="A named person signs off the final report."
              breaks="Analysts act outside the case. Run every response action through the case so timestamps are captured."
            />
          </Example>
        </div>

        <CtaCard label="Custom SOAR development" side={<FirstPlaybooks />}>
          <CtaHead
            eyebrow="Custom SOAR development"
            title="Want These Playbooks Running on Your Stack?"
          />
          <CtaBody>
            WhyCrew builds playbooks around your tools, approval paths and
            clients, tests them on your past alerts and hands over the code.
          </CtaBody>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button href="/services/custom-soar-development">
              Custom SOAR development
            </Button>
          </div>
        </CtaCard>

        <H2 id="build-first">Which SOAR Playbooks Should You Build First?</H2>
        <P>
          Build the alerts that fire often and need little judgment first. For
          most SOCs that means phishing response, SIEM enrichment, threat intel
          enrichment and ticket hygiene, followed by one gated ransomware
          playbook so your approval process is tested before a real emergency.
        </P>
        <P>
          Industry surveys show the same pattern. In 2024, phishing response was
          the most automated security process, used by 52% of organizations. By
          2025, 66% of organizations had at least partial automated response,
          but only 13% had automated it fully. Most teams still leave the final
          call on risky actions to a person.
        </P>
        <BuildStats />

        <H2 id="build">How to Build a SOAR Playbook</H2>
        <P>
          You build a playbook by turning a process your analysts already follow
          into a tested workflow. Here is the full process, using a phishing
          playbook as the worked example.
        </P>
        <DataTable
          head={["Step", "What you do", "Phishing example"]}
          rows={[
            ["1. Pick the alert", "Choose a frequent alert your team handles the same way every time", "Reported phishing emails"],
            ["2. Set the trigger", "Decide what starts a run and what is out of scope", "The report button and email gateway alerts"],
            ["3. List the data", "Name each piece of data and the tool that supplies it", "Links, attachments and sender from the email, reputation from threat intel, domain age, copies found by a mailbox search"],
            ["4. Map the decisions", "Write each verdict and the rule behind it", "Malicious if intel or the sandbox flags it, or the domain is under 30 days old. Clicked if anyone opened a link. Safe if every check is clean"],
            ["5. Add approvals", "Mark risky actions and name who approves them", "Quarantine runs alone. Resetting an executive's password waits for the SOC lead"],
            ["6. Test it", "Replay real past alerts before it touches live ones", "Run last month's reported emails and compare its verdicts with what analysts decided"],
            ["7. Go live slowly", "Start read-only, then let it act, and give it an owner", "Two to four weeks of verdicts only, then switch on quarantine. The email security lead owns it"],
          ]}
        />
        <P>Once the seven steps are done, the finished playbook runs like this.</P>
        <Diagram
          label="The finished phishing playbook: a reported email is enriched, every mailbox is searched and the case is classified. Malicious copies are quarantined and the sender blocked, a click hands off to the credential threat playbook, and a clean email is closed with the reporter thanked."
          title="The Finished Playbook, End to End"
        >
          <PhishFlow />
        </Diagram>
        <P>
          The build itself is the quick part. Most of the time goes into testing
          and agreeing who approves what.
        </P>

        <H2 id="template">Phishing Playbook Template</H2>
        <P>
          Fill this in before you open your playbook editor. Write each line in
          plain words, the way you would explain it to a new analyst. If you
          can&apos;t fill a line yet, the playbook isn&apos;t ready to build.
        </P>
        <Template />
        <h3 className="scroll-mt-28 pt-8 text-[17px] font-semibold leading-snug text-bright">
          How to Use This Template
        </h3>
        <Numbered
          items={[
            "Copy the block and swap each phishing value for your own, using the comments as a guide.",
            "Walk through it with the analysts who handle that alert today. They will spot a missing step in minutes.",
            "Build each section as a block in your SOAR platform, in the same order.",
            "Keep the filled template next to the playbook and update both whenever one changes.",
          ]}
        />
        <P>
          Most teams skip the <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[13px] text-bright">if_data_is_missing</code>{" "}
          section. It is the one that stops a playbook from quietly closing a
          real attack as safe.
        </P>

        <H2 id="break-down">Why SOAR Playbooks Break and How to Fix Them</H2>
        <P>
          Playbooks rarely crash. They keep running on assumptions that stopped
          being true and report success while doing it.
        </P>
        <DataTable
          head={["Problem", "What happens", "Fix"]}
          rows={[
            ["Data drift", "A vendor renames a field, the playbook reads an empty value and takes the default branch", "Check required fields first and treat empty values as failures"],
            ["Rule drift", "A tuned detection rule starts meaning something new", "Review the playbook whenever its trigger rule changes"],
            ["Broken integrations", "An expired token stops actions from landing", "Send one test alert through each playbook every day"],
            ["Branch sprawl", "Too many conditions leave odd cases untested", "Split large playbooks into smaller ones"],
            ["No owner", "Nobody notices drift until an incident", "Give each playbook a named owner and a quarterly review"],
          ]}
        />

        <H2 id="measure">How to Measure SOAR Playbook Performance</H2>
        <P>
          Record a baseline before go-live, then compare these numbers each
          month.
        </P>
        <DataTable
          head={["Metric", "What it shows"]}
          rows={[
            ["MTTR (mean time to respond)", "Time from alert to a completed response"],
            ["MTTC (mean time to contain)", "Time from detection until the threat can no longer spread"],
            ["Alert reduction rate", "Share of alerts closed without an analyst"],
            ["Escalation rate", "How often a run needs a person"],
            ["Playbook error rate", "Runs that end in an error, override or rollback"],
          ]}
        />

        <CtaCard label="For MSSPs" side={<Tenants />}>
          <CtaHead
            eyebrow="For MSSPs"
            title="Share One Playbook Library Without Mixing Client Data"
          />
          <CtaBody>
            We design client-scoped execution, per-client SLAs and per-client
            audit trails into your platform, so a fix to the core library
            reaches every tenant at once.
          </CtaBody>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button href="/services/mssp-engineering-partner">
              See how we design for client isolation
            </Button>
          </div>
        </CtaCard>

        <H2 id="faq">Frequently Asked Questions About SOAR Playbooks</H2>
        <div className="mt-6">
          <FaqAccordion faqs={FAQS} columns={1} />
        </div>
      </ArticleShell>
    </>
  );
}
