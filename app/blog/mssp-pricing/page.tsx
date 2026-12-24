import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleShell, type TocEntry } from "@/components/blog/article-shell";
import { DataTable, H2, H3, P, QuickAnswer, Strong } from "@/components/blog/prose";
import { Button } from "@/components/ui/button";
import { FaqAccordion, type FaqItem } from "@/components/ui/faq";
import { breadcrumbLd, faqLd } from "@/lib/jsonld";
import { breadcrumbLabel, postBySlug, postPath } from "@/lib/blog";
import { CTA_HREF, ROBOTS, SITE } from "@/lib/site";
import { ogImage, ogImageLd } from "@/lib/og";
import { MsspPricingCalculator } from "./mssp-pricing-calculator";
import { articlePageLd, authorLd } from "@/lib/authors";

const post = postBySlug("mssp-pricing")!;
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
  { id: "mssp-pricing-by-company-size", label: "MSSP Pricing By Company Size" },
  { id: "what-you-get-at-each-mssp-price-level", label: "What You Get At Each MSSP Price Level" },
  { id: "why-do-mssp-prices-vary-so-much", label: "Why Do MSSP Prices Vary So Much?" },
  { id: "mssp-pricing-models-compared", label: "MSSP Pricing Models Compared" },
  { id: "real-vendor-prices-and-a-worked-example", label: "Real Vendor Prices And A Worked Example" },
  { id: "hidden-mssp-costs-to-check-before-you-sign", label: "Hidden MSSP Costs To Check Before You Sign" },
  { id: "mssp-pricing-calculator", label: "MSSP Pricing Calculator" },
  { id: "is-an-mssp-cheaper-than-an-in-house-soc", label: "Is An MSSP Cheaper Than An In-House SOC?" },
  { id: "how-to-read-an-mssp-quote", label: "How To Read An MSSP Quote" },
  { id: "how-mssps-should-price-their-own-services", label: "How MSSPs Should Price Their Own Services" },
  { id: "frequently-asked-questions", label: "Frequently Asked Questions" },
];

const FAQS: FaqItem[] = [
  {
    q: "What Is The Difference Between MSP And MSSP Pricing?",
    a: "MSP and MSSP services cover different work, so they're priced differently. An MSP runs your IT, often for $100 to $250 per user a month. An MSSP charges for security work such as monitoring and response. If one contract covers both, ask for the security price on its own line.",
    aNode: (
      <>
        <A href="/blog/msp-vs-mssp">MSP and MSSP services</A> cover different
        work, so they&apos;re priced differently. An MSP runs your IT, often for
        $100 to $250 per user a month. An MSSP charges for security work such as
        monitoring and response. If one contract covers both, ask for the
        security price on its own line.
      </>
    ),
  },
  {
    q: "How Much Does MDR Cost Compared With An MSSP?",
    a: "MDR usually costs $8 to $30 per endpoint a month, which is less than a full MSSP. MDR and MSSP services overlap on finding and stopping threats, but firewall management and compliance reports often sit outside MDR.",
    aNode: (
      <>
        MDR usually costs $8 to $30 per endpoint a month, which is less than a
        full MSSP. <A href="/blog/mdr-vs-mssp">MDR and MSSP services</A> overlap
        on finding and stopping threats, but firewall management and compliance
        reports often sit outside MDR.
      </>
    ),
  },
  {
    q: "How Much Does A Managed SOC Cost?",
    a: "A managed SOC, also sold as SOC as a service, is estimated at $3,000 to $15,000 a month for a 50-person company with 75 endpoints. The price depends on whether tools and hands-on response are included.",
    aNode: (
      <>
        A managed SOC, also sold as{" "}
        <A href="/blog/soc-as-a-service">SOC as a service</A>, is estimated at
        $3,000 to $15,000 a month for a 50-person company with 75 endpoints. The
        price depends on whether tools and hands-on response are included.
      </>
    ),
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
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE.url}/#website` },
    author: authorLd(post.author),
    publisher: { "@id": `${SITE.url}/#organization` },
    about: { "@type": "Thing", name: "Managed security services pricing" },
    image: ogImageLd(PATH),
    articleSection: post.cluster,
    keywords: post.topics.join(", "),
  };
}

/** The calculator, as the design declares it. */
function calculatorLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "MSSP Pricing Calculator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    url: `${SITE.url}${PATH}#mssp-pricing-calculator`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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

/** Shared frame for the inline CTA cards: copy left, proof panel right. */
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
  side: ReactNode;
  children: ReactNode;
}) {
  return (
    <aside
      aria-label={label}
      className="relative mt-10 grid items-center gap-6 rounded-lg border border-accent/30 bg-gradient-to-br from-accent/8 via-surface/60 to-surface/60 p-6 sm:p-7 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
    >
      <span aria-hidden className="absolute -top-px left-7 h-0.5 w-14 bg-accent" />
      <div className="min-w-0">
        <p className={EYEBROW}>{eyebrow}</p>
        <h3 className="mt-3 text-[1.4rem] font-semibold leading-tight tracking-tight text-bright">
          {title}
        </h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-body">{body}</p>
        <div className="mt-5 flex flex-wrap gap-2.5">{children}</div>
      </div>
      {side}
    </aside>
  );
}

/**
 * A small key/value proof panel with a dotted leader, grouped under one or
 * more subheadings. The design uses it for the margin example and the
 * rent-versus-own comparison beside each CTA.
 */
type Row = { k: string; v: string; tone?: "ok" | "warn" };

function ProofPanel({
  label,
  groups,
}: {
  label: string;
  groups: { title: string; rows: Row[] }[];
}) {
  return (
    <div
      aria-label={label}
      className="min-w-0 rounded-md border border-line/70 bg-void p-4 font-mono text-[12.5px] leading-snug"
    >
      {groups.map((g, gi) => (
        <div
          key={g.title}
          className={
            gi > 0 ? "mt-2 border-t border-dashed border-line pt-3.5" : ""
          }
        >
          <p
            className={`pb-1.5 text-[10.5px] uppercase tracking-[0.14em] ${
              gi === 0 ? "text-accent" : "text-faint"
            }`}
          >
            {g.title}
          </p>
          {g.rows.map((r) => (
            <p
              key={r.k}
              className="flex items-baseline gap-2 py-1 text-body"
            >
              <span className="whitespace-nowrap">{r.k}</span>
              <i
                aria-hidden
                className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-line"
              />
              <span
                className={`whitespace-nowrap ${
                  r.tone === "warn"
                    ? "text-warn"
                    : r.tone === "ok"
                      ? "text-accent"
                      : "text-bright"
                }`}
              >
                {r.v}
              </span>
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

function MarginPanel() {
  return (
    <ProofPanel
      label="What one client costs an MSSP to serve"
      groups={[
        {
          title: "Example 60-user client",
          rows: [
            { k: "Client pays", v: "$5,000" },
            { k: "Cost to serve", v: "$3,000" },
            { k: "Margin", v: "40%", tone: "ok" },
          ],
        },
        {
          title: "After a new cloud app",
          rows: [
            { k: "Extra log bill", v: "+$600", tone: "warn" },
            { k: "Invoice", v: "$5,000" },
            { k: "Margin", v: "28%", tone: "warn" },
          ],
        },
      ]}
    />
  );
}

function RentOwnPanel() {
  return (
    <ProofPanel
      label="Rented platform compared with an owned platform"
      groups={[
        {
          title: "Rented platform",
          rows: [
            { k: "New client", v: "more per-GB fees", tone: "warn" },
            { k: "Renewal", v: "vendor sets the price", tone: "warn" },
          ],
        },
        {
          title: "Owned platform",
          rows: [
            { k: "Build", v: "one-time, fixed price" },
            { k: "Per-GB license", v: "$0", tone: "ok" },
            { k: "Source code", v: "yours", tone: "ok" },
          ],
        },
      ]}
    />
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorLd()) }}
      />

      <ArticleShell
        post={post}
        toc={TOC}
        notes={["Prices checked December 2026"]}
      >
        <QuickAnswer>
          MSSP pricing typically runs from $25 to $200 per user a month in the
          US. Basic protection starts near $25, fully managed 24/7 monitoring
          usually begins around $40, and regulated companies often pay $100 or
          more. In total, expect $2,000 to $12,000 a month with up to 100
          employees and $8,000 to $30,000 with 101 to 250.
        </QuickAnswer>
        <P>
          A <A href="/blog/what-is-an-mssp">managed security service provider
          (MSSP)</A> bases that price on how many people and devices it covers,
          who responds to an attack and which compliance rules you follow.
        </P>
        <P>
          {
            "Use these figures to plan your 2027 budget. They're estimates from published US pricing guides and vendor price pages, checked in December 2026. They aren't quotes."
          }
        </P>

        <H2 id="mssp-pricing-by-company-size">MSSP Pricing By Company Size</H2>
        <DataTable
          head={["Company Size", "Monthly Cost", "Annual Cost"]}
          rows={[
            ["Up to 100 employees", "$2,000 to $12,000", "$24,000 to $144,000"],
            ["101 to 250 employees", "$8,000 to $30,000", "$96,000 to $360,000"],
            ["251 to 750 employees", "$20,000 to $100,000+", "$240,000 to $1.2M+"],
            [
              "Over 750 employees",
              "$25,000 to $100,000+, usually a custom quote",
              "$300,000 to $1.2M+",
            ],
          ]}
        />
        <P>
          {
            "Very small firms usually hit a minimum fee first. Published minimums run from about $300 to $1,000 a month, so a 10-person office can end up paying $30 to $100 per user even on a basic plan."
          }
        </P>
        <P>
          {
            "Be careful with mid-size averages. Some guides put everyone from 100 to 1,000 employees in one band of $7,000 to $25,000 a month. At 1,000 people, $25,000 is only $25 each, which buys basic protection rather than fully managed 24/7 monitoring."
          }
        </P>

        <H2 id="what-you-get-at-each-mssp-price-level">
          What You Get At Each MSSP Price Level
        </H2>
        <P>{"This is the same 100-person company at six levels of service."}</P>
        <DataTable
          head={[
            "Service Level",
            "Per User A Month",
            "Monthly Cost For 100 Users",
            "What's Usually Included",
          ]}
          rows={[
            [
              "Security tools watched by the vendor",
              "About $22",
              "About $2,240",
              "24/7 monitoring of devices, logins and logs. Your team sets up the tools and handles most follow-up work",
            ],
            [
              "Basic",
              "$25 to $40",
              "$2,500 to $4,000",
              "Device protection, email security, multi-factor login and business-hours response",
            ],
            [
              "Core",
              "$40 to $70",
              "$4,000 to $7,000",
              "Basic plus a 24/7 security operations center (SOC), login protection, staff training and vulnerability scans",
            ],
            [
              "Advanced",
              "$70 to $100",
              "$7,000 to $10,000",
              "Core plus incident response hours, compliance support and security advice",
            ],
            [
              "Regulated or complex",
              "$100 to $200+",
              "$10,000 to $20,000+",
              "Advanced plus a dedicated team, custom response times and industry-specific tools",
            ],
            [
              "Security with managed IT",
              "$200 to $400",
              "$20,000 to $40,000",
              "Security plus help desk, patching, backup and device support",
            ],
          ]}
        />
        <P>
          {
            "Providers draw these lines differently, so use the last column to place a quote and ignore the plan name."
          }
        </P>
        <P>
          {
            "For most companies with no security staff, Core is the level to price first. It's the cheapest level where the provider runs the tools and watches them overnight for you. If a quote comes in below $25 per user, check that you're buying analysts' time as well as software."
          }
        </P>

        <H2 id="why-do-mssp-prices-vary-so-much">
          Why Do MSSP Prices Vary So Much?
        </H2>
        <P>
          {
            "Published ranges seem to contradict each other because most of them measure different services."
          }
        </P>
        <DataTable
          head={["Published Range", "What It's Measuring"]}
          rows={[
            [
              "$6 to $35 per device or user",
              "Monitoring or managed detection and response (MDR), often at higher volumes",
            ],
            ["$25 to $100 per user", "Security bundles for small businesses"],
            [
              "$45 to $73 per endpoint",
              "Average MSSP packages in a 2024 provider survey",
            ],
            [
              "$50 to $200+ per user",
              "Broad coverage with 24/7 monitoring, log management and compliance work",
            ],
            [
              "$200 to $400 per user",
              "Security and IT support in one contract",
            ],
          ]}
        />
        <P>
          {
            "Match the scope first and compare the price second. A $60 quote that includes stopping an attack can be better value than a $35 quote that only sends alerts."
          }
        </P>

        <H2 id="mssp-pricing-models-compared">MSSP Pricing Models Compared</H2>
        <P>{"Your pricing model decides what makes the bill go up."}</P>
        <DataTable
          head={["Model", "You Pay For", "Best For", "Watch For"]}
          rows={[
            [
              "Per user",
              "Each employee and their devices",
              "Offices with several devices per person",
              "Contractors, shared mailboxes and service accounts counted as users",
            ],
            [
              "Per endpoint or asset",
              "Each laptop, server or workload",
              "Plants, clinics and shared workstations",
              "Higher rates for servers and firewalls",
            ],
            [
              "Log volume",
              "Data ingested, per GB or events per second",
              "Services built around a log platform (SIEM)",
              "Overage fees when a new app adds logs",
            ],
            [
              "Tiered package",
              "A fixed bundle or device band",
              "Simple budgeting",
              "Price jumps between bands",
            ],
            [
              "Flat fee",
              "An agreed scope at one price",
              "Stable environments",
              "Vague scope and change orders",
            ],
            [
              "\u00c0 la carte",
              "Individual services",
              "Filling gaps beside an in-house team",
              "Totals that creep up",
            ],
            [
              "Monitoring only",
              "Alerts, with response billed separately",
              "Teams that can fix problems themselves",
              "Hourly charges after an incident",
            ],
          ]}
        />
        <P>
          {
            "Many contracts mix two of these, such as a per-user fee with a log allowance."
          }
        </P>
        <H3>How To Compare Per-User And Per-Endpoint Quotes</H3>
        <P>
          {
            "Multiply the endpoint price by your endpoints per user. With 150 endpoints and 100 users, that's 1.5. A $45 endpoint quote becomes $67.50 per user, and a $73 quote becomes $109.50."
          }
        </P>
        <H3>Why Log-Based Pricing Is Hard To Budget</H3>
        <P>
          A new cloud app or a noisy firewall raises your log volume without a
          single new hire. With per-GB{" "}
          <A href="/blog/siem-cost-licensing-vs-custom-built">SIEM pricing</A>,
          that growth lands on the invoice. Ask for a cap or a fixed allowance.
        </P>

        <H2 id="real-vendor-prices-and-a-worked-example">
          Real Vendor Prices And A Worked Example
        </H2>
        <P>
          {
            "Most MSSPs keep prices private. A few security vendors publish theirs, which gives you a floor to check quotes against."
          }
        </P>
        <DataTable
          head={["Vendor And Product", "What It Covers", "List Price A Month"]}
          rows={[
            [
              "Huntress Managed EDR",
              "Laptops, desktops and servers",
              "$8.99 per endpoint",
            ],
            [
              "Huntress Managed ITDR",
              "User logins and accounts",
              "$4.80 per identity",
            ],
            ["Huntress Managed SIEM", "Security logs", "$4.00 per data source"],
            ["Huntress Awareness Training", "Staff training", "$2.08 per learner"],
            [
              "eSentire MDR",
              "Threat detection and response",
              "$17 to $28 per user for 10 to 100 users, plus $2,500 a year",
            ],
            [
              "Field Effect MDR",
              "Threat detection and response",
              "$5 to $25 per user, onboarding included",
            ],
            [
              "UnderDefense MDR",
              "Threat detection and response",
              "From $11 per asset on an annual contract",
            ],
          ]}
        />
        <P>
          {
            "Take a company with 100 employees, 150 endpoints and 20 log sources. Huntress bills at least 50 units per product if you buy direct, so this company pays for 50 log sources even though it has 20. Here's the bill at list prices."
          }
        </P>
        <DataTable
          head={["Item", "Billed Quantity", "Monthly Cost"]}
          rows={[
            ["Managed EDR", "150 endpoints", "$1,348.50"],
            ["Managed ITDR", "100 identities", "$480.00"],
            ["Managed SIEM", "50 log sources", "$200.00"],
            ["Awareness training", "100 learners", "$208.00"],
            [<Strong key="t">Total</Strong>, "", <Strong key="v">$2,236.50</Strong>],
          ]}
        />
        <P>
          {
            "That's about $22 per user before volume discounts, and it leaves out deployment, integration and daily management. A full MSSP costs more because its people tune the rules, isolate the infected laptop and prepare the audit evidence."
          }
        </P>

        <H2 id="hidden-mssp-costs-to-check-before-you-sign">
          Hidden MSSP Costs To Check Before You Sign
        </H2>
        <DataTable
          head={["Cost", "Typical Price", "What To Ask"]}
          rows={[
            ["Onboarding", "$0 to $10,000 once", "Is it waived on a longer term?"],
            [
              "Extra incident response",
              "$150 to $500+ an hour",
              "How many hours are included?",
            ],
            [
              "Tool licenses",
              "Quoted separately",
              "Are SIEM and EDR licenses in the fee?",
            ],
            [
              "Longer log retention",
              "Quoted separately",
              "How many days are searchable?",
            ],
            [
              "Part-time security chief (virtual CISO)",
              "From about $3,000 a month",
              "Is any advice included already?",
            ],
            [
              "Penetration tests and audits",
              "$10,000 to $50,000+ each",
              "Who books and pays for them?",
            ],
            [
              "Leaving early",
              "Depends on the contract",
              "What's the exit fee, and can we take our logs and detection rules?",
            ],
          ]}
        />
        <P>
          {
            "Incident response is the one that can break a budget. If a hijacked account takes 40 hours to investigate, you'd owe $6,000 to $20,000 on top of the monthly fee."
          }
        </P>
        <H3>How Much Compliance Adds</H3>
        <P>
          {
            "Healthcare and financial companies commonly pay 20% to 40% more for compliance-ready services. PCI DSS, the card payment standard, shows why. It asks for 12 months of audit logs with the latest three months ready to search, and somebody has to store and review them. HIPAA, SOC 2 and CMMC add their own evidence and reporting work, so name every rule you follow on the first call."
          }
        </P>

        <H2 id="mssp-pricing-calculator">MSSP Pricing Calculator</H2>
        <P>
          {
            "Enter your users, endpoints, log sources and industry to get a monthly and yearly estimate. It's free, and you don't need to give an email address."
          }
        </P>
        <MsspPricingCalculator />
        <P>
          {
            "To check it by hand, multiply your users by the rate for the level you need, then add any extras from the table above. A 60-person clinic at the Core rate would pay $2,400 to $4,200 a month. Add 20% to 40% for compliance and the range becomes $2,880 to $5,880."
          }
        </P>

        <CtaCard
          label="For MSSPs: what each client costs"
          eyebrow="For MSSPs"
          title="Do You Know What Each Client Costs You?"
          body="If you run an MSSP, bring your client count, log volume and current SIEM bill to a free 20-minute call. A WhyCrew engineer will go through the numbers with you."
          side={<MarginPanel />}
        >
          <Button href={CTA_HREF}>Book a free call</Button>
        </CtaCard>

        <H2 id="is-an-mssp-cheaper-than-an-in-house-soc">
          Is An MSSP Cheaper Than An In-House SOC?
        </H2>
        <P>
          {
            "Below about 250 employees, almost always. Above that, it depends on the rate you're quoted."
          }
        </P>
        <P>
          {
            "One seat staffed around the clock needs 8,760 hours of cover a year. An analyst gives you roughly 1,800 after leave and training, so you need about five people. At the US median pay of $129,180 (May 2025 data), that's $645,900 a year in base pay alone. An MSSP's yearly fee passes that figure at these sizes."
          }
        </P>
        <DataTable
          head={["MSSP Rate Per User", "Company Size Where Costs Match"]}
          rows={[
            ["$50 a month", "About 1,075 users"],
            ["$100 a month", "About 540 users"],
            ["$200 a month", "About 270 users"],
          ]}
        />
        <P>
          {
            "Your real break-even comes later, because base pay leaves out benefits, tools and a manager. Published models for a fully tooled 24/7 SOC start at about $2 million a year."
          }
        </P>
        <P>
          {
            "There's a middle option. Keep one or two security people for the daytime and pay a provider for nights and weekends."
          }
        </P>

        <H2 id="how-to-read-an-mssp-quote">How To Read An MSSP Quote</H2>
        <P>{"Four common phrases can hide a big difference in service."}</P>
        <DataTable
          head={["If The Quote Says", "Ask This"]}
          rows={[
            [
              "\u201c24/7 coverage\u201d",
              "Are analysts on shift all night, or is someone on call?",
            ],
            [
              "\u201cResponse included\u201d",
              "Will you isolate a device yourselves, or only tell us to?",
            ],
            [
              "\u201cPer device\u201d",
              "Do servers, virtual machines and firewalls count the same as laptops?",
            ],
            ["\u201cAnnual renewal\u201d", "What's the most the price can rise?"],
          ]}
        />
        <P>
          {
            "Send every provider the same brief, and ask for one price per user with each exclusion on its own line. Then compare the three-year totals. Committing for longer often earns 10% to 20% off, but that's worth less without a cap on the next renewal."
          }
        </P>
        <P>
          {
            "Finish with one scenario. If ransomware shows up on a laptop at 2 a.m., what will you do in the first 15 minutes, and what will it cost me?"
          }
        </P>

        <H2 id="how-mssps-should-price-their-own-services">
          How MSSPs Should Price Their Own Services
        </H2>
        <P>
          {
            "If you run an MSSP, start with what each client costs you. Add analyst time, platform and log costs, licenses, support and a share of onboarding. Then divide by one minus your target margin."
          }
        </P>
        <P>
          {
            "Say a 60-user client costs you $3,000 a month and you want a 40% gross margin. $3,000 divided by 0.6 is $5,000, or about $83 per user. If that client adds a cloud app and your log bill rises by $600, the invoice stays the same and your margin drops to 28%."
          }
        </P>
        <P>
          To protect that margin, put a log allowance in every contract and keep{" "}
          <A href="/blog/mssp-infrastructure-optimization">
            MSSP infrastructure costs
          </A>{" "}
          from rising with each new client.
        </P>
        <P>
          We&apos;ve seen the effect first-hand. One growing MSSP came to us
          with projected SIEM software costs above $180,000 a year. After it{" "}
          <A href="/case-studies/siem-rent-to-owned-platform">
            moved to a platform it owns
          </A>
          , it saved $110,000 in the first year, with another $160,000 projected
          for the second.
        </P>
        <P>
          {
            "WhyCrew earns its money by building those platforms for a one-time fixed price, so we have a commercial interest in owning over renting. An owned platform still needs infrastructure and upkeep. We don't sell managed security to end clients."
          }
        </P>

        <CtaCard
          label="For MSSPs: rent versus own"
          eyebrow="For MSSPs"
          title="Add Clients Without Adding License Cost"
          body="On a platform you own, a new client adds infrastructure cost instead of another per-GB invoice. We build it, then hand over the code."
          side={<RentOwnPanel />}
        >
          <Button href={CTA_HREF}>Talk to an engineer</Button>
        </CtaCard>

        <H2 id="frequently-asked-questions">Frequently Asked Questions</H2>
        <div className="mt-6">
          <FaqAccordion faqs={FAQS} columns={1} />
        </div>
      </ArticleShell>
    </>
  );
}
