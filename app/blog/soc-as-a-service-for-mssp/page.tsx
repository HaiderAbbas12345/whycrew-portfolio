import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleShell, type TocEntry } from "@/components/blog/article-shell";
import { Bullets, DataTable, H2, Numbered, P, Strong } from "@/components/blog/prose";
import { Button } from "@/components/ui/button";
import { FaqAccordion, type FaqItem } from "@/components/ui/faq";
import { breadcrumbLd, faqLd } from "@/lib/jsonld";
import { breadcrumbLabel, postBySlug, postPath } from "@/lib/blog";
import { ROBOTS, SITE } from "@/lib/site";
import { ogImage, ogImageLd } from "@/lib/og";
import { authorLd } from "@/lib/authors";

const post = postBySlug("soc-as-a-service-for-mssp")!;
const PATH = postPath(post);

export const metadata: Metadata = {
  // `absolute` keeps the title exactly as specified — the root layout's
  // "%s | WhyCrew" template would push it past the SERP cutoff.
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
  { id: "what-is-soc-as-a-service-for-mssp", label: "What Is SOC As A Service For MSSP?" },
  { id: "how-soc-as-a-service-works-for-an-mssp", label: "How SOC As A Service Works For An MSSP" },
  { id: "how-mssps-deliver-soc-as-a-service-to-clients", label: "How MSSPs Deliver SOC As A Service To Clients" },
  { id: "mssp-vs-mdr-vs-soc-as-a-service", label: "MSSP Vs MDR Vs SOC As A Service" },
  { id: "benefits-and-trade-offs-for-mssps", label: "Benefits And Trade-Offs For MSSPs" },
  { id: "what-a-soc-partner-should-actually-do-for-an-mssp", label: "What A SOC Partner Should Actually Do For An MSSP" },
  { id: "how-multi-tenancy-works-in-an-mssp-soc", label: "How Multi-Tenancy Works In An MSSP SOC" },
  { id: "who-owns-the-client-data-and-detection-rules", label: "Who Owns The Client Data And Detection Rules?" },
  { id: "how-soc-as-a-service-costs-grow-with-every-client", label: "How SOC As A Service Costs Grow With Every Client" },
  { id: "rent-build-or-own-the-platform-behind-your-soc", label: "Rent, Build Or Own The Platform Behind Your SOC" },
  { id: "when-renting-stops-making-sense-for-an-mssp", label: "When Renting Stops Making Sense For An MSSP" },
  { id: "final-thoughts", label: "Final Thoughts" },
  { id: "faq", label: "FAQs" },
];

const FAQS: FaqItem[] = [
  {
    q: "What Is An MSSP SOC?",
    a: "An MSSP SOC is the security operations center an MSSP uses to monitor all of its clients from one place. It can run fully in-house, fully through a partner, or as a mix where the MSSP's analysts work on a shared multi-tenant platform.",
  },
  {
    q: "How Much Does SOC As A Service Cost For An MSSP?",
    a: "It depends on the pricing model. Partners charge per endpoint, per user, per client tenant or by GB of data per day, and data-based pricing grows fastest because every new client and log source adds volume.",
  },
  {
    q: "Can An MSSP White-Label SOC As A Service?",
    a: "Most channel-focused SOC partners support white-label delivery with your logo on reports and portals. Check that the partner never contacts your clients directly and that you keep the data if you leave.",
  },
  {
    q: "How Long Does It Take To Launch SOC As A Service?",
    a: "With a partner, an MSSP can usually start selling within a few weeks, since the platform and analysts already exist. Each new client then needs its own onboarding, which takes from a few days to a few weeks depending on its log sources.",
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
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}${PATH}` },
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE.url}/#website` },
    author: authorLd(post.author),
    publisher: { "@id": `${SITE.url}/#organization` },
    about: [{ "@type": "Thing", name: "SOC as a service for MSSPs" }],
    image: ogImageLd(PATH),
    articleSection: post.cluster,
    keywords: post.topics.join(", "),
  };
}

/* ------------------------------------------------- page-local design blocks */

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

/** Inline CTA card, same frame as the other posts. */
function CtaCard({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <aside
      aria-label={title}
      className="relative mt-10 rounded-lg border border-accent/30 bg-gradient-to-br from-accent/8 via-surface/60 to-surface/60 p-6 sm:p-7"
    >
      <span aria-hidden className="absolute -top-px left-7 h-0.5 w-14 bg-accent" />
      <h3 className="text-[1.4rem] font-semibold leading-tight tracking-tight text-bright">
        {title}
      </h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-body">{body}</p>
      <div className="mt-5 flex flex-wrap gap-2.5">{children}</div>
    </aside>
  );
}

const CH_TICK = "fill-faint font-mono text-[12px]";
const CH_VALUE = "fill-bright text-[12.5px] font-semibold";
const CH_LEGEND = "fill-body text-[13px] font-semibold";
const RENTED = "#5b83ff";
const OWNED = "#2dd4a8";

/** Rented vs owned platform cost as client count grows (example figures). */
function CostChart() {
  const rented = [
    { cx: 208, cy: 250, label: "~$120k", lx: 208, ly: 238, anchor: "middle" },
    { cx: 385, cy: 170, label: "~$280k", lx: 385, ly: 158, anchor: "middle" },
    { cx: 680, cy: 95, label: "~$430k", lx: 668, ly: 84, anchor: "end" },
  ] as const;
  const owned = [
    { cx: 208, cy: 232 },
    { cx: 385, cy: 240 },
    { cx: 680, cy: 236 },
  ];
  return (
    <figure className="mt-8 rounded-lg border border-line/70 bg-surface/50 px-4 pt-4 pb-3.5 sm:px-5">
      <svg
        viewBox="0 0 720 380"
        role="img"
        aria-labelledby="ct cd"
        className="block h-auto w-full overflow-visible"
      >
        <title id="ct">
          Example chart of SOC as a service for MSSP platform costs, with
          rented cost rising from about $120,000 a year at 10 clients to about
          $430,000 at 50 clients while an owned platform stays close to flat
          after the build
        </title>
        <desc id="cd">
          Rented platform cost rises from about $120,000 a year at 10 clients
          to about $280,000 at 25 and about $430,000 at 50. An owned platform
          has a build cost up front, then stays close to flat.
        </desc>
        {[60, 135, 210, 285].map((y) => (
          <line key={y} x1="90" y1={y} x2="680" y2={y} className="stroke-line" />
        ))}
        <line x1="90" y1="310" x2="680" y2="310" className="stroke-faint" />
        {[
          { y: 64, t: "$450k" },
          { y: 139, t: "$300k" },
          { y: 214, t: "$150k" },
          { y: 314, t: "$0" },
        ].map((t) => (
          <text key={t.t} x="80" y={t.y} textAnchor="end" className={CH_TICK}>
            {t.t}
          </text>
        ))}
        {[
          { x: 208, t: "10 clients" },
          { x: 385, t: "25 clients" },
          { x: 680, t: "50 clients" },
        ].map((t) => (
          <text key={t.t} x={t.x} y="334" textAnchor="middle" className={CH_TICK}>
            {t.t}
          </text>
        ))}
        <text x="385" y="362" textAnchor="middle" className="fill-faint text-[11.5px]">
          Annual platform cost (example figures, not quotes)
        </text>

        <polyline
          points={rented.map((p) => `${p.cx},${p.cy}`).join(" ")}
          fill="none"
          stroke={RENTED}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {rented.map((p) => (
          <g key={p.label}>
            <circle cx={p.cx} cy={p.cy} r="5" fill={RENTED} />
            <text x={p.lx} y={p.ly} textAnchor={p.anchor} className={CH_VALUE}>
              {p.label}
            </text>
          </g>
        ))}

        <polyline
          points={owned.map((p) => `${p.cx},${p.cy}`).join(" ")}
          fill="none"
          stroke={OWNED}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {owned.map((p) => (
          <circle key={p.cx} cx={p.cx} cy={p.cy} r="5" fill={OWNED} />
        ))}

        <rect x="104" y="22" width="14" height="4" rx="2" fill={RENTED} />
        <text x="126" y="28" className={CH_LEGEND}>
          Rented platform grows with clients and data
        </text>
        <rect x="420" y="22" width="14" height="4" rx="2" fill={OWNED} />
        <text x="442" y="28" className={CH_LEGEND}>
          Owned platform is built once with fixed upkeep
        </text>
      </svg>
    </figure>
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
        <div className="relative overflow-hidden rounded-lg border border-accent/25 bg-accent/6 p-6 sm:p-7">
          <p className="text-[15px] leading-[1.7] text-body">
            SOC as a service for MSSP is a wholesale model where a partner
            handles 24/7 threat monitoring, alert triage, investigation and
            incident response, and the MSSP resells that coverage to its own
            clients, usually under its own brand. It lets an MSSP offer
            round-the-clock monitoring without staffing every shift. The
            trade-off is cost, because most partners charge per seat or per GB
            of data, so the bill rises with every client you sign.
          </p>
        </div>

        <H2 id="what-is-soc-as-a-service-for-mssp">What Is SOC As A Service For MSSP?</H2>
        <P>
          For a single company,{" "}
          <A href="/blog/soc-as-a-service">SOC as a service</A>{" "}
          means buying security monitoring from an outside team. An{" "}
          <A href="/blog/what-is-an-mssp">MSSP</A>
          , or an MSP moving into security services, buys the same capability
          wholesale and sells it on to many clients. The partner runs the
          analysts and tooling in the background, and the MSSP keeps the
          client contract and usually the branding.
        </P>
        <P>
          Staffing is the main reason MSSPs take this route. Watching one seat
          around the clock means covering 168 hours a week, and that takes
          five or six analysts once leave and turnover are counted. An MSSP
          with 10 or 20 clients rarely earns enough margin on monitoring
          contracts to carry that payroll, plus a shift lead and the tooling
          behind the team.
        </P>

        <H2 id="how-soc-as-a-service-works-for-an-mssp">How SOC As A Service Works For An MSSP</H2>
        <P>
          Behind every SOC as a service for MSSP offer, the work runs as a loop
          for each client tenant. Most partners follow the same six stages,
          even when they name them differently.
        </P>
        <Numbered
          items={[
            <>
              <Strong>Onboarding the client tenant:</Strong> The partner
              connects the client&apos;s endpoints, identity provider, cloud
              accounts and firewalls through agents, APIs or log forwarding.
              This usually takes days to a few weeks per client, depending on
              how many sources need parsing.
            </>,
            <>
              <Strong>Collecting telemetry:</Strong> Logs from each client flow
              into a shared multi-tenant platform, kept separate by tenant.
            </>,
            <>
              <Strong>Triage:</Strong> Automation and AI triage close
              duplicates and known false positives, then analysts review
              what&apos;s left.
            </>,
            <>
              <Strong>Investigation:</Strong> Confirmed alerts go to senior
              analysts, who work out scope, root cause and the affected assets.
            </>,
            <>
              <Strong>Response or escalation:</Strong> The partner contains the
              threat within the authority you set for that client, or
              escalates it into your PSA with the evidence attached.
            </>,
            <>
              <Strong>Reporting:</Strong> Each client gets its own monthly
              report, often branded with your logo, covering incidents,
              response times and open risks.
            </>,
          ]}
        />
        <P>
          The first weeks after onboarding are noisy. Alert volume drops as
          analysts tune rules to what&apos;s normal for each client, so judge a
          partner on month three, not week one.
        </P>

        <H2 id="how-mssps-deliver-soc-as-a-service-to-clients">How MSSPs Deliver SOC As A Service To Clients</H2>
        <P>
          Most MSSPs don&apos;t hand everything over. They choose a delivery
          model per client, and many run two or three models at once.
        </P>
        <DataTable
          head={["Model", "Who Watches Alerts", "Who Talks To The Client", "Best Fit"]}
          rows={[
            ["Fully managed white label", "The partner, 24/7", "You, under your brand", "MSSPs with no SOC team yet"],
            ["After hours, weekends and holidays", "You by day, the partner at night", "You", "MSSPs with a small day team"],
            ["Overflow and specialist", "You first, the partner on alert spikes and complex cases", "You", "Growing MSSPs during onboarding spikes"],
            ["Co-managed", "Both teams in the same console", "You", "MSSPs building their own SOC slowly"],
          ]}
        />
        <P>
          After-hours coverage is the usual starting point. Your analysts
          handle business hours, when clients call anyway, and the partner
          covers the 128 hours a week when nobody on your side is working.
        </P>
        <P>
          Co-managed setups give you the most control. They only work if both
          teams share one case record, because separate tools turn every
          handover into a chain of emails with nobody sure who owns the case.
        </P>

        <H2 id="mssp-vs-mdr-vs-soc-as-a-service">MSSP Vs MDR Vs SOC As A Service</H2>
        <P>
          The three labels overlap, and partners often use them loosely. What
          separates them is the scope of the work and who acts once a threat
          is confirmed.
        </P>
        <DataTable
          head={["Service", "Main Job", "Who Acts On A Confirmed Threat", "Typical Coverage"]}
          rows={[
            ["MSSP", "Runs and monitors security tools such as firewalls, VPNs and email filtering", "Often the client's IT team, after a notification", "Security devices and infrastructure"],
            ["MDR", "Detects and contains active threats", "The provider, within agreed limits", "Endpoint, identity and cloud"],
            ["SOC as a service", "Runs the full SOC workflow, from collecting logs to response and reporting", "The provider or the MSSP, depending on the scope agreed", "Every log source the client connects"],
          ]}
        />
        <P>
          For an MSSP, these work more like service tiers than rival options.
          Many start with managed tools and add MDR and SOC tiers through a
          partner as clients ask for more. The{" "}
          <A href="/blog/mdr-vs-mssp">difference between MDR and an MSSP</A>{" "}
          matters most in the client contract, because it sets who is expected
          to act when an alert turns out to be real.
        </P>

        <H2 id="benefits-and-trade-offs-for-mssps">Benefits And Trade-Offs For MSSPs</H2>
        <P>
          SOC as a service solves the staffing problem quickly, but it moves
          other problems onto your contract.
        </P>
        <DataTable
          head={["Benefit", "Trade-Off To Plan For"]}
          rows={[
            ["24/7 coverage without hiring night shifts", "Less control over how alerts are handled and how fast rules change"],
            ["Launch a SOC offer within weeks", "Onboarding each client still takes effort and access from your side"],
            ["Senior analysts and threat hunters you couldn't hire alone", "The partner learns each client's business slowly, so context gaps cause wrong priorities early on"],
            ["Room to sell higher-tier services like MDR", "Platform cost rises with every client if pricing is per GB or per seat"],
            ["White-label reports that carry your brand", "Client logs and detection rules sit in the partner's system"],
          ]}
        />
        <P>
          The benefits show up on day one. The trade-offs show up at renewal
          time and when you try to leave, which is why the next three sections
          matter more than the sales demo.
        </P>

        <H2 id="what-a-soc-partner-should-actually-do-for-an-mssp">What A SOC Partner Should Actually Do For An MSSP</H2>
        <P>
          Plenty of offers sold as SOC as a service are alert forwarding with
          a better name. The partner watches a dashboard, spots something odd
          and opens a ticket in your PSA, and your own team still investigates
          and contains it.
        </P>
        <P>
          A proper SOC partner investigates the alert, confirms whether
          it&apos;s a threat and acts within limits you agree in advance. Those
          limits matter because you answer to the client when something goes
          wrong.
        </P>
        <P>Check these points in every proposal.</P>
        <Bullets
          items={[
            "Response authority per client, meaning which actions the partner may take alone (isolating a laptop, disabling an account) and which need your approval first",
            "Telemetry scope beyond endpoints, since endpoint-only coverage misses account takeover attacks that start in identity and cloud logs",
            "Escalation into your PSA as a ticket with the verdict and evidence, synced both ways with ConnectWise, Autotask, HaloPSA or ServiceNow",
            "Service levels set by severity and reported per client every month",
            "Incident response terms, including whether a retainer is included or billed as a new contract in the middle of a breach",
            "Tool fit, meaning whether the partner works inside the SIEM and EDR your clients already run or replaces them with its own stack",
          ]}
        />
        <P>
          When a proposal stays vague on response authority, expect alert
          forwarding.
        </P>

        <H2 id="how-multi-tenancy-works-in-an-mssp-soc">How Multi-Tenancy Works In An MSSP SOC</H2>
        <P>
          Multi-tenancy means one platform holds many clients while keeping
          each client&apos;s data, users and rules apart. It&apos;s what lets a
          small team cover dozens of clients without logging in and out of
          separate consoles.
        </P>
        <P>
          A well-built multi-tenant SOC gives your analysts one alert queue
          across all clients, sorted by severity and SLA. Each client still has
          its own data store, its own response rules and its own reports.
          Analysts can search across tenants when a new threat appears, so you
          find every affected client in one query instead of twenty.
        </P>
        <P>
          Ask any partner how tenants are separated and who on their team can
          see each one. Role-based access per tenant should be standard, along
          with a full audit log of who viewed or changed what. Clients in
          finance and healthcare will ask you the same question, so you need a
          clear answer to pass on.
        </P>

        <H2 id="who-owns-the-client-data-and-detection-rules">Who Owns The Client Data And Detection Rules?</H2>
        <P>
          Most MSSPs ask this question too late. When you rent a
          partner&apos;s platform, the client logs and the detection rules
          your analysts tuned all live in someone else&apos;s system.
        </P>
        <P>
          That works while the relationship works. It turns into a problem
          when the partner raises prices or gets acquired, because moving
          providers can mean rebuilding detections and losing months of
          investigation history.
        </P>
        <P>Get these terms in writing before you sign.</P>
        <Numbered
          items={[
            "The right to export all client logs and case records in a standard format.",
            "Ownership of custom detection rules, playbooks and tenant configurations your team writes or pays to have written.",
            "A clear statement that the partner won't contact or sell to your clients directly.",
          ]}
        />
        <P>
          White-label branding on client portals and reports is easy to
          negotiate because every partner offers it. Export rights and rule
          ownership take more pushing, and they decide how hard it is to
          leave.
        </P>

        <H2 id="how-soc-as-a-service-costs-grow-with-every-client">How SOC As A Service Costs Grow With Every Client</H2>
        <P>
          Most SOC as a service for MSSP contracts are priced in one of three
          ways. You pay per endpoint or user each month, per client tenant, or
          by data volume in GB per day. Data-volume pricing deserves the
          closest watch because client log volume tends to grow faster than
          client count.
        </P>
        <DataTable
          head={["Pricing Model", "How The Bill Grows", "Watch Out For"]}
          rows={[
            ["Per endpoint or user", "With every seat you add", "Small clients with many devices eat margin"],
            ["Per tenant", "With every new client", "Minimum fees on tiny clients"],
            ["Data volume in GB per day", "With every log source and client", "Cloud and firewall logs push volume up fast"],
          ]}
        />
        <P>
          Here&apos;s how that plays out on an ingestion-priced SIEM, the most
          common back end behind rented SOC platforms. The figures are examples
          of annual platform rent at typical MSSP log volumes, not quotes.
        </P>
        <CostChart />
        <P>
          The rented line climbs because every new client adds data, and data
          is what you pay for. Yearly vendor price increases then land on top
          of the volume growth. An owned platform carries a build cost up front
          and fixed maintenance after it, so adding the fortieth client barely
          moves the platform bill.
        </P>
        <P>
          Your clients compare prices too. When they{" "}
          <A href="/blog/mssp-pricing">get a quote for MSSP services</A>
          , they usually see a price per user or per endpoint, so a platform
          bill that grows per GB squeezes the gap between what you pay and what
          you charge. The same per-GB model sits behind most{" "}
          <A href="/blog/siem-cost-licensing-vs-custom-built">SIEM licensing costs</A>
          , and it gets more expensive as clients move more workloads to the
          cloud.
        </P>

        <CtaCard
          title="Is Your Platform Bill Growing Faster Than Your Client List?"
          body="Send us your SIEM, client count and rough monthly log volume. Our engineers will map what an owned, multi-tenant platform would cost you against the rent you pay today."
        >
          <Button href="/contact">Get Your Cost Comparison</Button>
          <Button href="/services/custom-siem-development" variant="ghost">
            Custom SIEM Development
          </Button>
        </CtaCard>

        <H2 id="rent-build-or-own-the-platform-behind-your-soc">Rent, Build Or Own The Platform Behind Your SOC</H2>
        <P>
          Every MSSP SOC has two layers. One is the people who work the alerts
          and the other is the platform they work in. You can rent both, build
          both, or own the platform while keeping your own analysts.
        </P>
        <DataTable
          head={["Factor", "Rent A SOCaaS Partner", "Build Everything In-House", "Own The Platform, Keep Your Analysts"]}
          rows={[
            ["Time to launch", "Weeks", "A year or more", "A few months, client by client"],
            ["Platform cost as you grow", "Rises with clients and data", "Fixed after the build", "Fixed after the build"],
            ["Analysts", "The partner's", "Yours", "Yours, with a partner for night shifts if needed"],
            ["Data and detection ownership", "Inside the partner's system", "Yours", "Yours"],
            ["Engineering effort", "Low", "Very high", "Handled by a build partner"],
            ["Best fit", "Under about 10 clients", "Large MSSPs with engineering teams", "Growing MSSPs with rising platform bills"],
          ]}
        />
        <P>
          Renting is the right call when you&apos;re small. You launch fast and
          avoid a build you can&apos;t yet fund.
        </P>
        <P>
          Building everything yourself rarely pays off. Detection engineers are
          hard to hire, and a long build means paying the rent on your current
          platform until it&apos;s finished.
        </P>
        <P>
          Owning the platform sits between the two. Your analysts stay on your
          payroll and a build partner delivers the multi-tenant SIEM and SOC
          platform, which then belongs to you, so platform cost stops rising
          with each client.
        </P>

        <H2 id="when-renting-stops-making-sense-for-an-mssp">When Renting Stops Making Sense For An MSSP</H2>
        <P>
          No single client count tells you when to switch, but the same signals
          keep showing up.
        </P>
        <Bullets
          items={[
            "Your platform bill grew faster than your revenue over the last year.",
            "You have 20 or more clients and plan to keep adding them.",
            "A few large clients produce most of your log volume and most of your platform cost.",
            "You already employ security or DevOps engineers who spend their time working around tool limits.",
            "Clients in finance or government ask where their logs are stored and who can see them.",
          ]}
        />
        <P>
          If two or more of these fit, run the numbers on owning. If none fit,
          keep renting and check again in a year.
        </P>
        <P>
          The move doesn&apos;t have to happen at once. A safe migration starts
          with the highest-cost log sources and runs in parallel with the
          current SIEM until each client is proven, so savings from the first
          clients help fund the rest.
        </P>

        <CtaCard
          title="Own The Platform And Keep Your Analysts"
          body="WhyCrew has already built an owned, multi-tenant SIEM and SOC platform for a live MSSP. We build yours for a one-time fee, run it in parallel with your current SIEM until each client is proven, then hand over full ownership."
        >
          <Button href="/services/mssp-engineering-partner">White Label SOC Platform</Button>
          <Button href="/contact" variant="ghost">
            Talk To An Engineer
          </Button>
        </CtaCard>

        <H2 id="final-thoughts">Final Thoughts</H2>
        <P>
          Renting a SOC partner is the fastest way for an MSSP to offer 24/7
          coverage, and for a small MSSP it&apos;s usually the right place to
          start. The model that gets you to 10 clients isn&apos;t always the
          one that gets you to 50. Before your next renewal, divide the last 12
          months of platform cost by your client count and compare it with the
          year before. If the cost per client went up while you grew, it&apos;s
          time to price out owning the platform.
        </P>

        <CtaCard
          title="Spend Analyst Hours On Real Incidents"
          body="Our AI SOC automation enriches, scores and closes routine alerts across every client tenant inside your own infrastructure, so a smaller team can cover more clients."
        >
          <Button href="/services/ai-powered-soc-automation">AI-Powered SOC Automation</Button>
          <Button href="/contact" variant="ghost">
            Book A Strategy Call
          </Button>
        </CtaCard>

        <H2 id="faq">FAQs</H2>
        <div className="mt-6">
          <FaqAccordion faqs={FAQS} columns={1} />
        </div>
      </ArticleShell>
    </>
  );
}
