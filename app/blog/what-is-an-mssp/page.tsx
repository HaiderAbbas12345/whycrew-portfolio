import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleShell, type TocEntry } from "@/components/blog/article-shell";
import { Bullets, H2, H3, Lead, Numbered, P, Strong } from "@/components/blog/prose";
import { Button } from "@/components/ui/button";
import { FaqAccordion, type FaqItem } from "@/components/ui/faq";
import { breadcrumbLd, faqLd } from "@/lib/jsonld";
import { breadcrumbLabel, postBySlug, postPath } from "@/lib/blog";
import { CTA_HREF, ROBOTS, SITE } from "@/lib/site";
import { ogImage, ogImageLd } from "@/lib/og";
import { articlePageLd, authorLd } from "@/lib/authors";

const post = postBySlug("what-is-an-mssp")!;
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
  { id: "what-is-an-mssp-in-cybersecurity", label: "What Is An MSSP?" },
  { id: "what-does-an-mssp-do", label: "What An MSSP Does" },
  { id: "how-does-an-mssp-work", label: "How An MSSP Works" },
  { id: "what-tools-does-an-mssp-use", label: "MSSP Tools" },
  { id: "why-do-businesses-use-an-mssp", label: "Why Use An MSSP" },
  { id: "what-are-the-limitations-of-an-mssp", label: "Limitations" },
  { id: "what-types-of-mssp-services-are-there", label: "Types Of MSSP Services" },
  { id: "who-needs-an-mssp", label: "Who Needs An MSSP" },
  { id: "how-much-does-an-mssp-cost", label: "MSSP Cost" },
  { id: "how-do-you-choose-the-right-mssp", label: "Choosing An MSSP" },
  { id: "is-an-mssp-right-for-your-business", label: "Is An MSSP Right For You?" },
  { id: "frequently-asked-questions-about-mssps", label: "FAQ" },
];

const FAQS: FaqItem[] = [
  {
    q: "What Does MSSP Stand For?",
    a: "MSSP stands for Managed Security Service Provider, a company that runs some or all of an organization's security operations for a monthly fee.",
  },
  {
    q: "What Is An MSSP In Healthcare?",
    a: "In healthcare, an MSSP protects patient data and supports HIPAA Security Rule requirements such as audit logging and access control. It should sign a Business Associate Agreement and monitor EHR systems and connected medical devices.",
  },
  {
    q: "Is An MSSP The Same As A SOC?",
    a: "A SOC is the team, processes and tools that monitor and respond to threats. An MSSP is a company that runs a SOC for many clients and adds services such as firewall management and compliance reporting.",
  },
  {
    q: "What Is The Difference Between An MSSP And An MSP?",
    a: "An MSP (Managed Service Provider) runs everyday IT such as devices, user accounts, networks and help desk support, usually from a Network Operations Center (NOC). An MSSP focuses only on security, monitoring and responding to threats around the clock from a Security Operations Center (SOC).",
  },
  {
    q: "Can An MSSP Replace My IT Team?",
    a: "An MSSP replaces or extends your security operations, not general IT. Someone still needs to manage devices and users, so many businesses use an MSP and an MSSP together.",
  },
  {
    q: "Is An MSSP Worth It For A Small Business?",
    a: "For most small businesses, yes. You get 24/7 monitoring and incident response for far less than hiring even one full-time security analyst, and small firms are targeted by the same attacks as large ones.",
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
    about: { "@type": "Thing", name: "Managed security service provider" },
    image: ogImageLd(PATH),
    articleSection: post.cluster,
    keywords: post.topics.join(", "),
  };
}

/* ------------------------------------------------- page-local design blocks */

const EYEBROW =
  "font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent";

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

/** First paragraph under an H2, which the design sets a little further down. */
function P1({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 text-[15px] leading-[1.75] text-body">{children}</p>
  );
}

/** Labelled flow of stages, e.g. how an alert moves through the SOC. */
function Flow({
  title,
  steps,
}: {
  title: string;
  steps: { k: string; v: string }[];
}) {
  return (
    <figure
      aria-label={title}
      className="mt-8 rounded-lg border border-line/70 bg-surface/50 p-5 sm:p-6"
    >
      <p className={`${EYEBROW} mb-5`}>{title}</p>
      <ol>
        {steps.map((s, i) => (
          <li key={i} className="relative flex gap-3.5 pb-5 last:pb-0">
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute left-[11px] top-7 h-[calc(100%-1rem)] w-px bg-line"
              />
            )}
            <span
              aria-hidden
              className="relative mt-0.5 flex size-[23px] shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/8 font-mono text-[10.5px] font-semibold text-accent"
            >
              {i + 1}
            </span>
            <span className="min-w-0">
              <span className="block text-[14px] font-semibold text-bright">
                {s.k}
              </span>
              <span className="mt-0.5 block text-[13.5px] leading-relaxed text-muted">
                {s.v}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** Inline CTA card; `side` puts a panel beside the copy on wide screens. */
function CtaCard({
  label,
  eyebrow,
  title,
  body,
  side,
  children,
}: {
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  side?: ReactNode;
  children: ReactNode;
}) {
  const copy = (
    <>
      <p className={EYEBROW}>{eyebrow}</p>
      <h3 className="mt-3 text-[1.4rem] font-semibold leading-tight tracking-tight text-bright">
        {title}
      </h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-body">{body}</p>
      <div className="mt-5 flex flex-wrap gap-2.5">{children}</div>
    </>
  );
  return (
    <aside
      aria-label={label}
      className={`relative mt-10 rounded-lg border border-accent/30 bg-gradient-to-br from-accent/8 via-surface/60 to-surface/60 p-6 sm:p-7 ${
        side ? "grid items-center gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" : ""
      }`}
    >
      <span aria-hidden className="absolute -top-px left-7 h-0.5 w-14 bg-accent" />
      {side ? (
        <>
          <div className="min-w-0">{copy}</div>
          {side}
        </>
      ) : (
        copy
      )}
    </aside>
  );
}

function LedgerRow({ k, children }: { k: string; children: ReactNode }) {
  return (
    <p className="flex items-baseline gap-2 py-1 text-body">
      <span className="whitespace-nowrap">{k}</span>
      <i
        aria-hidden
        className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-line"
      />
      {children}
    </p>
  );
}

/** Rented SIEM against an owned platform, beside the rent-vs-own CTA. */
function RentVsOwn() {
  return (
    <div
      aria-label="Rented SIEM compared with an owned platform"
      className="min-w-0 rounded-md border border-line/70 bg-void p-4 font-mono text-[12.5px] leading-snug"
    >
      <p className="pb-1.5 text-[10.5px] uppercase tracking-[0.14em] text-faint">
        Rented SIEM
      </p>
      <LedgerRow k="Each new client">
        <span className="whitespace-nowrap text-warn">
          more GB/day<span aria-hidden> ↑</span>
        </span>
      </LedgerRow>
      <LedgerRow k="Renewal">
        <span className="whitespace-nowrap text-warn">
          every year<span aria-hidden> ↑</span>
        </span>
      </LedgerRow>
      <p className="mt-2 border-t border-dashed border-line pt-3.5 pb-1.5 text-[10.5px] uppercase tracking-[0.14em] text-accent">
        Owned platform (WhyCrew)
      </p>
      <LedgerRow k="Build">
        <span className="whitespace-nowrap text-bright">one-time, fixed</span>
      </LedgerRow>
      <LedgerRow k="Per-GB license">
        <span className="whitespace-nowrap text-accent">$0</span>
      </LedgerRow>
      <LedgerRow k="Ownership">
        <span className="whitespace-nowrap text-accent">yours</span>
      </LedgerRow>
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

      <ArticleShell post={post} toc={TOC}>
        <Lead>
          An <Strong>MSSP (Managed Security Service Provider)</Strong> is a
          third-party company that monitors, manages and responds to cyber
          threats for other organizations, usually 24/7 from a Security
          Operations Center (SOC). Instead of building and staffing a full
          security team, businesses hire an MSSP to watch their networks, tune
          their security tools and help contain attacks.
        </Lead>

        <H2 id="what-is-an-mssp-in-cybersecurity">
          What Is An MSSP In Cybersecurity?
        </H2>
        <P1>
          In cybersecurity, an MSSP works as your outsourced security
          department. Here is what that covers in practice.
        </P1>
        <Bullets
          items={[
            <>
              <Strong>Main job.</Strong> Round-the-clock threat monitoring,
              detection and incident response
            </>,
            <>
              <Strong>Common services.</Strong> SIEM and log monitoring,
              intrusion detection, firewall and endpoint management with EDR or
              MDR, vulnerability scanning, penetration testing, threat hunting
              and incident response
            </>,
            <>
              <Strong>Why companies use one.</Strong> To cover security talent
              gaps, cut alert fatigue, meet compliance rules such as HIPAA, PCI
              DSS or GDPR, and get 24/7 protection for a predictable monthly fee
            </>,
            <>
              <Strong>How it differs from an MSP.</Strong> An MSP runs everyday
              IT from a Network Operations Center (NOC), while an MSSP focuses
              only on security, which is the core of the{" "}
              <A href="/blog/msp-vs-mssp">MSP vs MSSP</A> distinction
            </>,
          ]}
        />
        <P>
          You may also hear an MSSP called a managed security services (MSS)
          provider, an outsourced SOC provider or a security-focused MSP. A
          healthcare clinic, for example, might hire an MSSP to handle
          after-hours SIEM alerts and HIPAA log reviews.
        </P>

        <H2 id="what-does-an-mssp-do">What Does An MSSP Do?</H2>
        <P1>
          A provider takes over the security work that needs constant attention
          and specialist skills. Most of what a provider does falls into three
          groups.
        </P1>
        <H3>Monitoring And Detection</H3>
        <P>
          Security analysts watch your logs, endpoints and sign-ins around the
          clock. Detection rules are tuned to your environment, so unusual
          events, such as a login from two countries ten minutes apart or a new
          admin account created at 3 a.m., raise an alert instead of getting
          lost in noise.
        </P>
        <P>
          Many providers also run threat hunting, where analysts search for
          attackers who slipped past automated alerts.
        </P>
        <H3>Managing Security Tools</H3>
        <P>
          The provider configures and maintains your firewalls, VPNs, intrusion
          prevention and endpoint protection. It also scans for
          vulnerabilities, runs penetration tests when needed and tells you
          which weaknesses to patch first.
        </P>
        <P>
          This part rarely gets attention, but it matters. Security tools that
          nobody tunes tend to miss attacks or flood your team with false
          alarms.
        </P>
        <H3>Responding To Incidents</H3>
        <P>
          When an alert turns out to be a real attack, the provider
          investigates it and either contains the threat directly or tells your
          team exactly what to do. After the incident, it helps you recover and
          close the gap that let the attacker in.
        </P>
        <P>
          Most providers also prepare the logs and evidence needed for
          frameworks such as HIPAA, PCI DSS, GDPR and CCPA, which is what
          auditors and cyber insurers ask to see.
        </P>

        <H2 id="how-does-an-mssp-work">How Does An MSSP Work?</H2>
        <P1>
          The provider connects your systems to its own security platform,
          where automation and analysts decide which events need action. A
          typical engagement runs in six steps.
        </P1>
        <Numbered
          items={[
            <>
              <Strong>Scoping.</Strong> You agree on which systems are covered,
              the service levels and who gets called during an incident.
            </>,
            <>
              <Strong>Onboarding.</Strong> Agents and connectors start sending
              logs from your endpoints, servers, cloud accounts and identity
              provider. This usually takes a few weeks.
            </>,
            <>
              <Strong>Tuning.</Strong> Analysts adjust detection rules so normal
              activity in your business stops triggering alerts.
            </>,
            <>
              <Strong>Triage.</Strong> Automation and Tier 1 analysts filter out
              false positives, Tier 2 investigates real events and Tier 3
              handles complex incidents and threat hunting.
            </>,
            <>
              <Strong>Response.</Strong> Confirmed incidents are escalated to
              you within the agreed time. Depending on the contract, the
              provider may also act directly, for example by isolating an
              infected laptop or disabling a compromised account.
            </>,
            <>
              <Strong>Reporting.</Strong> You receive regular reports on
              incidents and open risks, with recommendations to improve your
              defenses.
            </>,
          ]}
        />
        <Flow
          title="How an alert moves through an MSSP"
          steps={[
            { k: "Your systems", v: "Endpoints, servers, cloud and identity" },
            { k: "Collection", v: "Agents and connectors send logs" },
            { k: "SIEM", v: "Correlates events into alerts" },
            { k: "Tier 1 and automation", v: "Filter false positives" },
            { k: "Tier 2", v: "Investigates real events" },
            { k: "Tier 3", v: "Complex incidents and hunting" },
            { k: "Response", v: "Notify your team or contain" },
            { k: "Report", v: "Findings and fixes" },
          ]}
        />
        <P>
          The way alerts move between{" "}
          <A href="/blog/soc-analyst-tiers-tier-1-2-3">SOC tiers</A> is what
          keeps senior analysts focused on real threats instead of routine
          noise.
        </P>
        <P>
          The model works because it is shared. One SOC and one set of security
          tools serve many clients, while each client&apos;s data stays
          separate. That is how a 50-person company can afford the kind of
          coverage a large enterprise builds in-house.
        </P>

        <H2 id="what-tools-does-an-mssp-use">What Tools Does An MSSP Use?</H2>
        <P1>
          Most providers build their service around a SIEM (Security
          Information and Event Management) platform. The SIEM collects logs
          from every client, correlates events and turns suspicious patterns
          into alerts for analysts. Put simply, the SIEM is the software, and
          the MSSP is the team that runs it and acts on what it finds.
        </P1>
        <P>Around the SIEM, providers typically run the following tools.</P>
        <Bullets
          items={[
            <>
              <Strong>EDR or XDR</Strong> to detect and contain threats on
              laptops and servers
            </>,
            <>
              <Strong>SOAR</Strong> to automate routine steps like enriching
              alerts and blocking known bad addresses
            </>,
            <>
              <Strong>Vulnerability scanners</Strong> to find unpatched systems
              and weak configurations
            </>,
            <>
              <Strong>Threat intelligence feeds</Strong> that match activity to
              known attacker techniques
            </>,
            <>
              <Strong>A ticketing portal</Strong> that tracks every case against
              the agreed service levels
            </>,
          ]}
        />
        <P>
          The SIEM is also the biggest cost line for most providers, because
          commercial SIEMs usually charge by the amount of data ingested each
          day. For MSSPs comparing platforms, the real question is{" "}
          <A href="/blog/siem-cost-licensing-vs-custom-built">
            how much does a SIEM cost
          </A>{" "}
          once log volumes grow with every new client.
        </P>

        <CtaCard
          label="Rent versus own"
          eyebrow="Stop renting. Start owning."
          title="Running Your MSSP On A Rented SIEM?"
          body="If you run an MSSP, WhyCrew can build your own SIEM and SOC platform for a one-time, fixed payment and hand over full ownership, so your costs stop rising with every new client's log volume."
          side={<RentVsOwn />}
        >
          <Button href="/services/custom-siem-development">
            Get a fixed-price estimate
          </Button>
        </CtaCard>

        <H2 id="why-do-businesses-use-an-mssp">Why Do Businesses Use An MSSP?</H2>
        <P1>
          Businesses use an MSSP when they need 24/7 security coverage but
          can&apos;t hire, afford or keep a full in-house team. For many small
          and mid-size companies, that describes their situation exactly.
        </P1>
        <P>
          The first reason is staffing. Keeping one security seat filled 24/7
          takes 8,760 hours a year, which is more than four full-time employees
          before vacations or turnover.
        </P>
        <P>
          Those people are also hard to find. US employers posted about 514,000
          cybersecurity job listings in a recent 12-month period, with only
          around 74 qualified workers for every 100 openings.
        </P>
        <P>
          Speed matters too. The average US data breach cost about $11.5
          million in 2026, and breaches took an average of 247 days to identify
          and contain. Large incidents push that average up, so most small
          companies would face far smaller bills, but the lesson holds. The
          longer an attacker goes unnoticed, the more damage they do.
        </P>
        <P>
          There are practical gains as well. You pay a monthly fee instead of
          buying SIEM, EDR and firewall licenses up front and hiring analysts to
          run them.
        </P>
        <P>
          And the provider produces the logs and evidence that auditors and
          cyber insurers ask for, which makes compliance work far lighter.
        </P>

        <H2 id="what-are-the-limitations-of-an-mssp">
          What Are The Limitations Of An MSSP?
        </H2>
        <P1>
          Outsourcing reduces your risk, but it does not take on your
          accountability. If customer data is breached, regulators and
          customers still hold your company responsible.
        </P1>
        <P>Watch for these common gaps before you sign.</P>
        <Bullets
          items={[
            "Alert-only contracts. Some providers tell you about an incident but leave containment to your team, which is a problem at 2 a.m. on a Sunday.",
            "Generic detection rules. Rules that are never tuned to your environment either bury you in false alarms or miss what matters.",
            "Missing business context. An outside team may not know that a large data transfer is unusual for your finance department.",
            "Unclear log ownership. If the provider owns the platform and your data, leaving can mean losing your history, so agree on export rights at the start.",
          ]}
        />
        <P>
          Some work also stays with you. Patching, user access reviews and
          backups usually remain your responsibility unless the contract says
          otherwise. If you outsource firewall management, for example, the
          provider typically monitors the firewalls and makes emergency blocks,
          while your team approves rule changes that affect business
          applications.
        </P>

        <H2 id="what-types-of-mssp-services-are-there">
          What Types Of MSSP Services Are There?
        </H2>
        <P1>
          Providers usually offer three ways of working together, and the right
          one depends on how much security staff you already have.
        </P1>
        <P>
          A fully managed service runs your security operations end to end. It
          suits companies with no dedicated security staff.
        </P>
        <P>
          A co-managed service splits the work between your team and the
          provider, usually on the same SIEM and ticketing system. A common
          setup is for the provider to cover nights and weekends while your team
          handles business hours.
        </P>
        <P>
          Staff augmentation supplies specialists, such as incident responders
          or cloud security engineers, for a project or a crisis.
        </P>

        <H2 id="who-needs-an-mssp">Who Needs An MSSP?</H2>
        <P1>
          Small and mid-size businesses benefit most, because they face the
          same attackers as large enterprises with a fraction of the staff.
          Regulated companies in healthcare and finance also rely on managed
          security to meet monitoring and reporting rules, and many large
          enterprises use one to cover nights, weekends or specialist skills.
        </P1>
        <P>These are clear signs it&apos;s time to bring one in.</P>
        <Bullets
          items={[
            "Nobody watches your security alerts after hours.",
            "A customer, auditor or cyber insurer is asking for 24/7 monitoring.",
            "You own security tools that nobody has fully configured.",
            "Your security team is one or two people who can't take time off.",
          ]}
        />

        <H2 id="how-much-does-an-mssp-cost">How Much Does An MSSP Cost?</H2>
        <P1>
          MSSP pricing depends on the number of users and devices you protect,
          how much log data you send and whether active response is included.
          Small businesses usually find per-user pricing easier to budget than
          pricing based on log volume.
        </P1>
        <P>
          Quotes for similar companies can vary widely, so compare monthly
          ranges by company size in our breakdown of{" "}
          <A href="/blog/mssp-pricing">MSSP pricing</A> before you sign a
          contract.
        </P>

        <H2 id="how-do-you-choose-the-right-mssp">
          How Do You Choose The Right MSSP?
        </H2>
        <P1>
          Choose a provider based on what it commits to in writing, not on its
          marketing. Ask every provider on your shortlist these questions.
        </P1>
        <Numbered
          items={[
            "Is your SOC staffed 24/7 by your own employees, or do you subcontract nights?",
            "How quickly do you triage alerts and escalate critical incidents, and is that in the contract?",
            "Which containment steps can you take without waiting for our approval?",
            "Which tools do you use, and do they work with the security tools we already own?",
            "Who owns our logs, how long are they kept, and can we export them if we leave?",
            "Do you hold a SOC 2 Type II report or ISO 27001 certification?",
            "Can you share references from companies in our industry?",
            "Can we see a sample monthly report?",
          ]}
        />
        <P>
          A provider that can&apos;t give clear answers on service levels and
          log ownership is one to avoid.
        </P>

        <H2 id="is-an-mssp-right-for-your-business">
          Is An MSSP Right For Your Business?
        </H2>
        <P1>
          An MSSP is the right choice when you need constant security coverage
          but can&apos;t justify building your own SOC. For most small and
          mid-size businesses, outsourcing is the most practical way to get 24/7
          protection.
        </P1>
        <P>
          Start by listing the security tools you already own and any compliance
          requirements you have. Then shortlist two or three providers and
          compare them on service levels, response scope and log ownership
          rather than headline price.
        </P>

        <CtaCard
          label="Talk to WhyCrew"
          eyebrow="Building or scaling an MSSP?"
          title="Own The Platform Your SOC Runs On"
          body="If you are an MSSP that wants to own its security platform instead of renting it, talk to the WhyCrew team about building your own SIEM and SOC for a fixed, one-time cost, with full ownership handed over to you."
        >
          <Button href={CTA_HREF}>Book a call</Button>
          <Button href="/services/custom-siem-development" variant="ghost">
            Custom SIEM Development
          </Button>
        </CtaCard>

        <H2 id="frequently-asked-questions-about-mssps">
          Frequently Asked Questions About MSSPs
        </H2>
        <div className="mt-6">
          <FaqAccordion faqs={FAQS} columns={1} />
        </div>
      </ArticleShell>
    </>
  );
}
