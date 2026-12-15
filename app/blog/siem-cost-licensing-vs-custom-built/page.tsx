import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleShell, type TocEntry } from "@/components/blog/article-shell";
import {
  Bullets,
  DataTable,
  H2,
  H3,
  Numbered,
  P,
  Strong,
} from "@/components/blog/prose";
import { Button } from "@/components/ui/button";
import { FaqAccordion, type FaqItem } from "@/components/ui/faq";
import { breadcrumbLd, faqLd } from "@/lib/jsonld";
import { breadcrumbLabel, postBySlug, postPath } from "@/lib/blog";
import { ROBOTS, SITE } from "@/lib/site";
import { ogImage, ogImageLd } from "@/lib/og";
import { SiemCostCalculator } from "./siem-cost-calculator";
import { articlePageLd, authorLd } from "@/lib/authors";

const post = postBySlug("siem-cost-licensing-vs-custom-built")!;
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
  { id: "quick-answer", label: "How Much Does A SIEM Cost?" },
  { id: "calculator", label: "SIEM Cost Calculator" },
  { id: "by-size", label: "SIEM Cost By Company Size" },
  { id: "pricing-models", label: "SIEM Pricing Models" },
  { id: "vendor-prices", label: "SIEM Pricing Comparison By Vendor" },
  { id: "included", label: "What's Included In SIEM Base Pricing And What Costs Extra" },
  { id: "cost-drivers", label: "What Makes Your SIEM Bill Go Up?" },
  { id: "tco", label: "SIEM Total Cost Of Ownership" },
  { id: "worth-it", label: "Is A SIEM Worth The Cost?" },
  { id: "pricing-fit", label: "Which Pricing Model Fits Your Company?" },
  { id: "managed-siem-pricing", label: "Managed SIEM Pricing" },
  { id: "budgeting", label: "How To Budget For Managed SIEM" },
  { id: "owning", label: "When Owning Your SIEM Costs Less" },
  { id: "reduce-cost", label: "How To Reduce SIEM Costs Without Losing Visibility" },
  { id: "faq", label: "FAQs" },
];

const FAQS: FaqItem[] = [
  {
    q: "Is SIEM Billed Monthly Or Yearly?",
    a: "It depends on the vendor. Cloud SIEMs usually bill usage every month, but many charge less if you commit for a year. Self-hosted licenses such as Graylog Enterprise are sold per year, and managed SIEM providers bill a monthly fee on a fixed-term contract.",
  },
  {
    q: "Do Managed SIEM Providers Charge For Data Overages?",
    a: "Many do. Per-GB and hybrid contracts usually include a log allowance and bill anything above it at an overage rate. Usage averaged over the year is almost always cheaper for you than usage measured each month, so ask which one the contract uses.",
  },
  {
    q: "Can You Lower Your SIEM Bill After You Sign?",
    a: "On pay-as-you-go plans, yes. Filter out noisy logs and the next invoice drops. Committed plans are harder to change, because a commitment tier usually can't be reduced for at least a month and annual licenses stay fixed until renewal, so measure your real log volume during a trial before you commit.",
  },
  {
    q: "Does A Managed SOC Cost More Than Managed SIEM?",
    a: "Usually, because it covers more. Managed SIEM is mainly the platform plus alert monitoring, at $5,000 to $15,000 a month for a typical mid-market company. A managed SOC, often sold as SOC as a service, adds incident response, threat hunting and often endpoint detection, so quotes for the same company tend to be higher.",
    aNode: (
      <>
        Usually, because it covers more. Managed SIEM is mainly the platform plus alert monitoring, at $5,000 to $15,000 a month for a typical mid-market company. A managed SOC, often sold as <A href="/blog/soc-as-a-service">SOC as a service</A>, adds incident response, threat hunting and often endpoint detection, so quotes for the same company tend to be higher.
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
    inLanguage: "en",
    isPartOf: { "@id": `${SITE.url}/#website` },
    author: authorLd(post.author),
    publisher: { "@id": `${SITE.url}/#organization` },
    image: ogImageLd(PATH),
    articleSection: post.cluster,
    keywords: post.topics.join(", "),
  };
}

/** The calculator, as a free tool, mirrors the content doc's WebApplication schema. */
function calculatorLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SIEM Cost Calculator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    url: `${SITE.url}${PATH}#calculator`,
    description:
      "Estimate annual SIEM cost across cloud per-GB, low-cost per-GB, per-employee and managed SIEM pricing models, with and without in-house analysts.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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

/** The TCO formula, set apart from the body text as in the content doc. */
function Formula() {
  return (
    <p className="mt-4 rounded-lg border border-line/70 bg-surface/50 px-5 py-4 font-mono text-[14px] leading-[1.9] text-body">
      <Strong>Annual SIEM TCO</Strong> = license or ingestion fees + retention
      storage + feature add-ons + deployment (year one) + integrations and
      tuning + staff + overage and egress
    </p>
  );
}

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorLd()) }}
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
        <div className="relative overflow-hidden rounded-lg border border-accent/25 bg-accent/6 p-6 sm:p-7 [&>p:first-child]:mt-0">
          <P>
            SIEM cost runs about $1,000 to $5,000 a month for a small
            team&apos;s self-service platform license, $5,000 to $25,000 a
            month for a mid-market company and $15,000 or more a month for
            an enterprise, before staff. Add the people who run it and the
            total usually lands at 2 to 7 times the platform fee, or about
            $30,000 to $200,000 a year for a small business, $150,000 to
            $800,000 for mid-market and $1 million to $5 million or more
            for an enterprise.
          </P>
          <P>
            Cloud SIEM list prices run from about $0.50 to $5.95 per GB of
            logs ingested at typical volumes, and a managed SIEM service
            typically costs $3,000 to $15,000 a month for small and
            mid-size businesses.
          </P>
        </div>
        <P>
          A <A href="/blog/what-is-siem">SIEM (security information and event management)</A> platform collects, stores and analyzes security logs so a team can spot threats and prove compliance.
        </P>
        <P>
          Every vendor price below is a list price taken from the
          vendor&apos;s own pricing page or its cloud marketplace listing
          in November 2026, which makes these the rates to budget against
          for 2027. Vendors can change list prices at any time, so check
          the date on any quote you sign. Size ranges, managed service
          rates and hidden-cost estimates are our own estimates, and each
          one is labeled where it appears.
        </P>

        <H2 id="quick-answer">How Much Does A SIEM Cost?</H2>
        <P>
          These unit costs show up on almost every SIEM quote.
        </P>
        <DataTable
          head={[
            "Cost line",
            "Current range (USD)",
            "Basis",
          ]}
          rows={[
            [
              "Cloud SIEM per GB ingested",
              "$0.50 to $5.95 per GB at typical volumes, falling below $0.10 only above 60,000 GB a month",
              "Vendor list prices",
            ],
            [
              "Per-user or per-employee SIEM license",
              "$12 to $21 per user a month",
              "Vendor list prices",
            ],
            [
              "Managed SIEM per endpoint",
              "$8 to $45 per endpoint a month",
              "Published managed SOC rate ranges",
            ],
            [
              "One security analyst",
              "$129,180 median salary, about $184,500 with benefits",
              "US government pay data, May 2025",
            ],
            [
              "Total cost versus platform fee",
              "2 to 7 times the platform fee for most teams",
              "Our calculations below",
            ],
          ]}
        />
        <P>
          The multiplier swings with staffing. A small team on a modest
          platform might spend twice the license in total, while a
          300-person company paying for two analysts can spend six or
          seven times the platform fee.
        </P>

        <H2 id="calculator">SIEM Cost Calculator</H2>
        <P>
          Nearly every pricing question we get comes down to five inputs.
          How many GB a day, how long you keep logs searchable, how many
          employees, how many endpoints and who watches the alerts.
        </P>
        <P>
          Enter yours to see an annual estimate for four common pricing
          models side by side, with and without your own analysts. Treat
          the result as a budgeting range, not a quote.
        </P>
        <SiemCostCalculator />
        <H3>What A 300-Person Company Would Pay At 50 GB A Day</H3>
        <P>
          We priced one example company with 300 employees, 50 GB of logs
          a day and 90 days searchable. The table shows the platform
          alone, then the same platform with two in-house analysts at
          about $184,500 each fully loaded.
        </P>
        <DataTable
          head={[
            "Option (list price, November 2026)",
            "Platform per year",
            "With 2 analysts",
          ]}
          rows={[
            [
              "Elastic Security Serverless, Complete ($0.60 per GB ingested in the first volume tier plus $0.04 per GB-month kept)",
              "$12,960",
              "$382,046",
            ],
            [
              "Splunk Enterprise term license, self-managed ($961.40 per GB/day a year, license only)",
              "$48,070",
              "$417,156",
            ],
            [
              "Per-employee SIEM at $16 per employee a month (Blumira Respond)",
              "$57,600",
              "$426,686",
            ],
            [
              "Microsoft Sentinel, 50 GB promotional commitment tier ($161.25 a day, sign-up closes December 31, 2026)",
              "$58,856",
              "$427,942",
            ],
            [
              "Microsoft Sentinel, pay-as-you-go ($4.30 per GB, East US)",
              "$78,475",
              "$447,561",
            ],
            [
              "Datadog Cloud SIEM ($5 per GB analyzed, annual billing)",
              "$91,250",
              "$460,336",
            ],
            [
              "CrowdStrike Falcon Next-Gen SIEM ($5.95 per GB, pay-as-you-go)",
              "$108,588",
              "$477,673",
            ],
          ]}
        />
        <P>
          The most expensive platform costs about eight times the
          cheapest. Add two analysts and every option lands between
          $382,000 and $478,000. For most teams, the staffing decision
          moves the budget far more than the vendor decision does.
        </P>
        <P>
          The cheapest per-GB rate also leaves more detection engineering
          to you, and two analysts only cover business hours.
          Round-the-clock coverage changes the math completely, as the
          staffing section below shows.
        </P>
        <H3>Monthly Platform Cost At 5, 20, 50 And 100 GB A Day</H3>
        <P>
          These are monthly platform costs at list price for a 30-day
          month.
        </P>
        <DataTable
          head={[
            "Daily log volume",
            "Elastic Security Serverless, Complete (ingest only, tiered)",
            "Microsoft Sentinel, pay-as-you-go",
            "Microsoft Sentinel, commitment tier",
            "Datadog Cloud SIEM",
            "CrowdStrike Falcon Next-Gen SIEM",
          ]}
          rows={[
            [
              "5 GB",
              "$90",
              "$645",
              "Not offered below 50 GB",
              "$750",
              "$893",
            ],
            [
              "20 GB",
              "$360",
              "$2,580",
              "Not offered below 50 GB",
              "$3,000",
              "$3,570",
            ],
            [
              "50 GB",
              "$900",
              "$6,450",
              "$4,838 (promotional tier, sign-up closes December 31, 2026)",
              "$7,500",
              "$8,925",
            ],
            [
              "100 GB",
              "$1,485",
              "$12,900",
              "$8,880",
              "$15,000",
              "$17,850",
            ],
          ]}
        />
        <P>
          Below 50 GB a day there&apos;s no commitment discount, so
          smaller teams pay the full rate. The Elastic column leaves out
          retention charges, so it isn&apos;t a like-for-like total.
        </P>
        <P>
          Don&apos;t estimate your volume from headcount. Two companies
          with the same staff can log very different amounts depending on
          their firewalls and cloud workloads. Microsoft Sentinel&apos;s
          free trial covers 31 days at up to 10 GB a day, which is long
          enough to run your real sources through it and price what you
          measure.
        </P>

        <H2 id="by-size">SIEM Cost By Company Size</H2>
        <P>
          SIEM cost scales with two things, how much log data you produce
          and whether you staff the platform yourself. These are our
          estimates for US organizations, built from current vendor list
          prices and US analyst pay.
        </P>
        <DataTable
          head={[
            "Organization size",
            "Typical log volume",
            "Platform only, per month",
            "Platform only, per year",
            "All-in with your own staff, per year",
          ]}
          rows={[
            [
              "Small business (under 250 employees, under 100 endpoints)",
              "5 to 25 GB a day",
              "$1,000 to $5,000",
              "$12,000 to $60,000",
              "$30,000 to $200,000",
            ],
            [
              "Mid-market (250 to 1,000 employees)",
              "25 to 200 GB a day",
              "$5,000 to $25,000",
              "$60,000 to $300,000",
              "$150,000 to $800,000",
            ],
            [
              "Enterprise (1,000 to 10,000 employees)",
              "200 GB to 1 TB a day",
              "$15,000 to $180,000",
              "$190,000 to $2.2 million",
              "$1 million to $5 million or more",
            ],
            [
              "Large enterprise or MSSP (10,000+ endpoints or many tenants)",
              "1 TB a day or more",
              "$75,000 or more",
              "$900,000 or more",
              "$3 million or more",
            ],
          ]}
        />
        <P>
          &quot;Platform only&quot; is what the vendor charges for the
          license or consumption plus storage, assuming you already have
          people to run it. &quot;All-in&quot; adds those people at US
          market pay. The low end assumes a small team working business
          hours, and the high end assumes someone watches the alerts 24/7.
        </P>

        <H2 id="pricing-models">SIEM Pricing Models</H2>
        <P>
          SIEM vendors bill on at least nine meters, and open-source tools
          add a tenth option with no license at all. For each model, ask
          what makes the bill go up, then pick the meter that grows
          slowest in your business.
        </P>
        <DataTable
          head={[
            "Pricing model",
            "What you pay for",
            "Example price (November 2026)",
            "Predictability",
          ]}
          rows={[
            [
              "Per GB ingested",
              "Each GB of logs sent to the SIEM",
              "$0.50 per GB (Elastic Essentials, first volume tier) to $5.95 per GB (CrowdStrike)",
              "Low, rises with log growth",
            ],
            [
              "Per GB analyzed",
              "Each GB the detection engine processes",
              "$5 per GB on annual billing (Datadog Cloud SIEM)",
              "Low to medium",
            ],
            [
              "GB/day capacity",
              "A license for a daily volume ceiling",
              "Graylog Enterprise from $15,000 a year at 10 GB a day, Splunk Enterprise $961 per GB/day a year in the 50 to 99 GB band",
              "Medium, with overage risk at peaks",
            ],
            [
              "Scans or credits",
              "Nothing to ingest, you pay when you search",
              "Sumo Logic Flex (no public dollar rate)",
              "Medium, depends on how often you query",
            ],
            [
              "Events per second plus flows",
              "Sustained event and network flow throughput",
              "IBM QRadar usage model, $12,074 a year for 500 EPS and 10,000 flows per minute on AWS Marketplace",
              "Medium, spikes during incidents",
            ],
            [
              "Per server",
              "Physical, virtual and cloud servers, unlimited log events",
              "IBM QRadar enterprise model, by quote",
              "High",
            ],
            [
              "Per asset",
              "Each monitored device",
              "Rapid7 Incident Command, from $70.40 per asset a year (Essentials, 251+ assets, AWS Marketplace)",
              "High",
            ],
            [
              "Per employee",
              "Headcount, with data volume off the meter",
              "$12 to $21 per employee a month (Blumira)",
              "High",
            ],
            [
              "Per agent tier",
              "A band of monitored agents",
              "Wazuh Cloud from $571 a month for up to 100 agents",
              "High within the tier",
            ],
            [
              "Open source, self-hosted",
              "No license, you pay for servers, storage and engineers",
              "$0 license, see the estimate below",
              "Medium, depends on your team",
            ],
          ]}
        />
        <H3>Paying Per GB Of Logs</H3>
        <P>
          Per-GB pricing charges for every gigabyte the SIEM takes in.
          It&apos;s the most common model and the one behind most of the
          surprise invoices we see.
        </P>
        <P>
          Commitment tiers, where you reserve a daily volume, cut the
          effective rate as volume grows. On Microsoft Sentinel the rate
          falls from $4.30 per GB on pay-as-you-go to $2.96 at 100 GB a
          day, $2.48 at 1,000 GB (42% less) and about $2.05 at the largest
          50,000 GB tier, which is where Microsoft&apos;s advertised
          saving of up to 52% comes from.
        </P>
        <P>
          Log volume rarely grows in a straight line. Turn on a new
          firewall, move a workload to the cloud or have one bad week with
          an incident, and ingestion can jump overnight. A budget set 12
          months earlier doesn&apos;t move with it.
        </P>
        <H3>Paying By Event Rate Or Server Count</H3>
        <P>
          Throughput licensing counts events per second (EPS), and
          sometimes network flows per minute. Server-based licensing
          counts every physical, virtual and cloud server instead and lets
          you ingest unlimited events.
        </P>
        <P>
          EPS works in stable environments. During an incident, though, a
          flood of events can push you past your licensed rate at exactly
          the moment you can least afford a throttled SIEM. Server-based
          licensing removes that risk and replaces it with a server count
          you have to keep accurate.
        </P>
        <H3>SIEM With Flat-Rate Or Unlimited Ingestion Pricing</H3>
        <P>
          Several pricing models take log volume off the bill, which makes
          them the most predictable choice when your logs are noisy or
          growing fast.
        </P>
        <Bullets
          items={[
            "Per user or per employee pricing. Blumira charges $12 to $21 per employee a month with unlimited data ingestion, so a chatty firewall doesn't change the invoice.",
            "Per data source pricing. Huntress Managed SIEM bills per data source each month, with an overage only if pooled volume passes 10 GB per source.",
            "Per asset or per server pricing. Rapid7 Incident Command prices by monitored asset, and IBM QRadar's server-based model counts physical, virtual and cloud servers and allows unlimited log events.",
            "A platform you own. A custom-built SIEM has no per-GB license at all after the build, and you pay only for infrastructure and people.",
          ]}
        />
        <P>
          Flat pricing shifts the risk rather than removing it. Headcount,
          asset or source counts still grow, and a flat plan can cost more
          than per-GB pricing when your logs are light.
        </P>
        <H3>Paying Only When You Search</H3>
        <P>
          Pay-per-search models charge little or nothing to ingest and
          bill when you query. They reward teams that search selectively,
          so model your hunting volume before you sign one.
        </P>
        <H3>Is There A Free SIEM?</H3>
        <P>
          Yes, <A href="/blog/open-source-siem">open-source SIEM</A> tools such as Wazuh, Graylog Open and Security Onion cost nothing to license. You pay for the infrastructure and for the engineers who keep it patched and tuned. Blumira also offers a free cloud SIEM edition with unlimited users and data, up to three cloud integrations and 14 days of log retention, which is too short for most compliance rules.
        </P>
        <P>
          Here&apos;s our rough estimate for a self-hosted setup at 50 GB
          a day with 90 days searchable. That&apos;s about 4.5 TB of raw
          logs, or roughly 9 TB of disk with one replica, which costs
          around $720 a month at typical cloud block-storage rates. Add
          three to four servers and the infrastructure comes to roughly
          $1,500 to $2,500 a month. Half to one engineer at about $184,500
          fully loaded brings the total to roughly $110,000 to $215,000 a
          year.
        </P>
        <P>
          So &quot;free&quot; usually costs about the same as a commercial per-employee SIEM once you count the people. It makes sense when you already have the engineering skill, or when you want full control over where data lives, which is the case a <A href="/blog/self-hosted-siem-system">self-hosted SIEM</A> is built for.
        </P>

        <H2 id="vendor-prices">SIEM Pricing Comparison By Vendor</H2>
        <P>
          Ten of the 13 SIEM vendors below have a published dollar price,
          and the other three only explain how they charge. At typical
          volumes the most expensive published per-GB rate is about 12
          times the cheapest ($5.95 against $0.50), which is why comparing
          the billing meter matters more than comparing logos.
        </P>
        <DataTable
          head={[
            "Vendor",
            "Pricing model",
            "Price (USD)",
            "Best for",
            "What else to know",
          ]}
          rows={[
            [
              "Elastic Security Serverless",
              "Per GB ingested plus per GB retained, in volume tiers",
              "Essentials $0.50 per GB for the first 1,500 GB a month, falling in steps to $0.0925 above 150,000 GB. Complete $0.60 falling to $0.111. Retention from $0.036 (Essentials) or $0.04 (Complete) per GB-month",
              "Engineering-heavy teams that build their own detections",
              "50 GB of egress free, then $0.05 per GB",
            ],
            [
              "Microsoft Sentinel",
              "Per GB, analytics tier plus data lake tier",
              "$4.30 per GB pay-as-you-go in East US (up to about $5.59 in West US), $296 a day for 100 GB ($2.96 per GB)",
              "Microsoft 365 and Azure shops",
              "Data lake tier billed separately, managed only in the Defender portal after March 31, 2027",
            ],
            [
              "Datadog Cloud SIEM",
              "Per GB analyzed",
              "$5 per GB on annual billing, $7.50 on demand",
              "Teams already on Datadog",
              "12 months of analysis and retention included",
            ],
            [
              "CrowdStrike Falcon Next-Gen SIEM",
              "Per GB of non-Falcon data",
              "$0.00595 per MB, which is $5.95 per GB",
              "Existing Falcon endpoint customers",
              "13-month retention included",
            ],
            [
              "Blumira",
              "Per employee",
              "$12, $16 or $21 per employee a month by edition",
              "Small and mid-size businesses without a SOC",
              "Required one-time onboarding fee of $250 or $500",
            ],
            [
              "Wazuh Cloud",
              "Per active-agent tier",
              "From $571 a month for up to 100 agents",
              "Budget-conscious teams with engineering time",
              "1 month indexed and 3 months archived at that tier",
            ],
            [
              "Graylog",
              "Daily volume or annual consumption",
              "Enterprise from $15,000 a year, Security from $18,000 a year (from 10 GB a day)",
              "Teams that start from log management",
              "Paid editions start at 10 GB a day",
            ],
            [
              "Splunk",
              "Per GB/day license, workload or quote",
              "Enterprise term license $575 to $2,277 per GB/day a year on AWS Marketplace ($961 at 50 to 99 GB a day). Splunk Cloud $822 to $2,049 per GB/day a year on its filed public-sector price list ($1,265 at 50 to 99 GB a day)",
              "Large, mature SOCs with high log volume",
              "Platform license only, Enterprise Security is priced on top",
            ],
            [
              "Sumo Logic Cloud SIEM",
              "Flex, nothing to ingest, billed on scans",
              "No public dollar rate",
              "Cloud-native teams that search selectively",
              "Unlimited users on Flex",
            ],
            [
              "IBM QRadar SIEM",
              "EPS plus flows per minute, or per managed virtual server",
              "Usage model from $12,074 a year for 500 EPS and 10,000 flows per minute (AWS Marketplace). Enterprise model by quote",
              "Compliance-heavy enterprises on premises",
              "Subscription or perpetual licenses on premises",
            ],
            [
              "Rapid7 Incident Command",
              "Per asset, three tiers",
              "From $70.40 (Essentials) to $123.20 (Ultimate) per asset a year for 251+ assets on AWS Marketplace",
              "Mid-market teams consolidating tools",
              "90 days of logs on Essentials or 180 days on Advanced and Ultimate, 13 months of alerts, more retention as an add-on",
            ],
            [
              "Google SecOps",
              "Ingestion-based subscription",
              "Quote only",
              "Enterprises with very high log volume",
              "Pricing by quote",
            ],
            [
              "Exabeam (now includes LogRhythm)",
              "Per GB ingested per day",
              "Quote only",
              "Teams focused on insider threats and behavior analytics",
              "LogRhythm merged into Exabeam in July 2024, and the self-hosted LogRhythm SIEM is sold separately",
            ],
          ]}
        />
        <P>
          Two figures in this table need context. Elastic advertises rates
          as low as $0.09 per GB, but those apply only above 150,000 GB a
          month, so a team sending 50 GB a day pays the first-tier rate of
          $0.50 or $0.60. And because Splunk Enterprise Security is priced
          on top of the platform, the Splunk rate above is a floor for a
          Splunk SIEM.
        </P>
        <P>
          Use the table to sanity-check a quote, not to replace one. List
          prices are a ceiling, and multi-year or volume deals usually
          land lower.
        </P>
        <CtaCard
          title="Paying Per GB For Every Client You Add?"
          body="WhyCrew helps MSSPs build their own multi-tenant SIEM and SOC platform for a one-time project fee, then hands over full ownership. No per-GB license as your client list grows."
        >
          <Button href="/services/mssp-engineering-partner">Talk To An MSSP Engineer</Button>
        </CtaCard>

        <H2 id="included">What&apos;s Included In SIEM Base Pricing And What Costs Extra</H2>
        <P>
          Two SIEMs with similar headline rates can end up far apart once
          add-ons are counted. Retention and support are the usual
          culprits.
        </P>
        <DataTable
          head={[
            "Vendor",
            "Included in the base price",
            "Billed separately",
          ]}
          rows={[
            [
              "Microsoft Sentinel",
              "Analytics tier ingestion and detections, up to 5 MB per user per day free for key security logs, basic Azure support",
              "Data lake ingestion ($0.05 per GB), processing ($0.10 per GB), storage ($0.026 per GB-month) and queries ($0.005 per GB), advanced data insights ($0.15 per compute hour), graph ($3 per compute hour), paid Azure support plans",
            ],
            [
              "Datadog Cloud SIEM",
              "800+ maintained detection rules, built-in threat intelligence, 100 free AI investigations per TB analyzed (minimum 50 a month)",
              "Workflows triggered by anything other than security findings",
            ],
            [
              "Elastic Security Serverless",
              "Security analytics at your tier",
              "Cloud posture management at $2 per asset a month for the first 100 assets, falling to $0.65 above 10,000, and AI model usage per million tokens (for example $4.50 per million input tokens for Claude 4.5 Sonnet)",
            ],
            [
              "Rapid7 Incident Command",
              "SIEM across three tiers (Essentials, Advanced, Ultimate), 90 or 180 days of logs by tier, 13 months of alerts, Quickstart deployment and training in year one",
              "Longer log and alert retention",
            ],
          ]}
        />

        <H2 id="cost-drivers">What Makes Your SIEM Bill Go Up?</H2>
        <P>
          SIEM cost is driven by five things. How much data you ingest,
          how long you keep it searchable, which feature tier you need,
          how many tenants you run and what happens at renewal.
        </P>
        <H3>How Much Log Data You Send</H3>
        <P>
          On per-GB platforms, ingestion is usually the biggest line on
          the bill. The noisiest sources tend to produce the fewest useful
          detections, so you end up paying premium rates to store data you
          rarely query.
        </P>
        <H3>Which Logs Cost The Most To Keep</H3>
        <P>
          Volume rarely lines up with detection value. That&apos;s why
          moving noisy sources to cheaper storage usually saves the most.
        </P>
        <DataTable
          head={[
            "Log source",
            "Typical volume",
            "Detection value",
            "Where it usually belongs",
          ]}
          rows={[
            [
              "Firewall, DNS, web proxy and NetFlow",
              "Very high",
              "Low per event",
              "Filter first, keep raw copies in a data lake or archive tier",
            ],
            [
              "Raw endpoint telemetry (the full EDR event stream)",
              "High",
              "Medium, the alerts carry most of the value",
              "Alerts in the analytics tier, raw events in a cheaper tier for hunting",
            ],
            [
              "Identity sign-in and audit logs",
              "Moderate",
              "High",
              "Analytics tier",
            ],
            [
              "Cloud platform activity and productivity-suite audit logs",
              "Low to moderate",
              "High",
              "Analytics tier, often free when the SIEM comes from the same vendor",
            ],
            [
              "Logs kept only for auditors",
              "Varies",
              "Rarely queried",
              "Data lake or archive tier",
            ],
          ]}
        />
        <P>
          Some SIEMs ingest a security product&apos;s alerts for free but
          bill the raw telemetry behind those alerts at the normal rate.
          Check exactly which data types a free allowance covers before
          you switch on a connector.
        </P>
        <H3>How Long You Keep Logs Searchable</H3>
        <P>
          Retention compounds. In month one you pay to keep one month of
          logs, and by month 12 you&apos;re paying for 12. Most teams only
          notice it on the second-year invoice.
        </P>
        <P>
          Where you keep old logs matters as much as how long. On
          Microsoft Sentinel, a GB sent to the data lake tier costs $0.15
          to ingest and process, against $4.30 for the analytics tier on
          pay-as-you-go. A full year of 50 GB-a-day logs in the lake costs
          about $475 a month to store at $0.026 per GB.
        </P>
        <P>
          In the US, a few rules usually set the minimum.
        </P>
        <Bullets
          items={[
            "PCI DSS Requirement 10.5.1 asks for at least 12 months of audit logs, with the latest three months immediately available.",
            "OMB M-26-14, which replaced M-21-31 in May 2026, asks federal agencies to keep logs searchable for at least six months and retrievable for at least 12.",
            "HIPAA, SOX and state laws add their own expectations, so check with your compliance team before you size retention.",
          ]}
        />
        <P>
          Included searchable retention ranges from one month (Wazuh
          Cloud&apos;s entry tier) to 13 months (CrowdStrike) depending on
          the vendor, which is one reason two quotes for &quot;the
          same&quot; SIEM can be far apart.
        </P>
        <H3>Which Features You Need</H3>
        <P>
          UEBA, threat intelligence, SOAR automation and AI assistants
          tend to live in higher tiers or come as add-ons. Some vendors
          now bill AI features per million tokens on top of ingest and
          retention.
        </P>
        <H3>SIEM Pricing For MSSPs</H3>
        <P>
          Per-GB pricing hits MSSPs harder than anyone, because every new client adds log volume and pushes the provider up a pricing curve it doesn&apos;t control. Some platforms also bill per workspace or per instance, so a separate tenant for each client multiplies the fee. That&apos;s why the <A href="/blog/multi-tenant-siem-architecture-mssps">multi-tenant SIEM architecture</A> shapes an MSSP&apos;s bill as much as its log volume does.
        </P>
        <P>
          Avoiding per-tenant ingestion fees usually means one of two
          things. Either a platform priced per client or per asset instead
          of per GB, or a multi-tenant platform the MSSP owns, where
          adding a client adds infrastructure cost but no license fee.
        </P>
        <P>
          The numbers from our own builds show the size of the gap. One MSSP&apos;s projected software bill had passed $180,000 a year when it moved to a platform it owns, and it <A href="/case-studies/siem-rent-to-owned-platform">saved $110,000 in the first year and a projected $160,000 in the second</A>. Another MSSP running more than 40 enterprise clients was paying $50,000 a month in SIEM licensing and cut that cost by 62% after the move.
        </P>
        <H3>What Happens At Renewal</H3>
        <P>
          A contract sized to today&apos;s volume renews at next
          year&apos;s volume. Last term&apos;s overage becomes next
          term&apos;s commitment, and on per-GB pricing the license grows
          with your logs.
        </P>

        <H2 id="tco">SIEM Total Cost Of Ownership</H2>
        <P>
          SIEM total cost of ownership is the license plus storage,
          deployment, integrations, detection tuning and the people who
          run it, measured over the contract term, usually three years.
          For a self-run SIEM, the license is often less than half of it.
        </P>
        <Formula />
        <H3>Why Staff Is The Biggest Cost</H3>
        <P>
          This is how 24/7 coverage adds up, using US government pay data.
        </P>
        <Numbered
          items={[
            "A year has 8,760 hours. A full-time analyst works roughly 1,800 productive hours once leave and training are taken out.",
            "Keeping one seat staffed around the clock therefore takes about five analysts.",
            "The median US information security analyst earned $129,180 in May 2025. Wages are about 70% of what employers pay per worker once benefits are counted, which puts each analyst at about $184,500 fully loaded.",
            "Five analysts cost about $922,700 a year, before a SIEM engineer, a manager or the software.",
          ]}
        />
        <P>
          When a team tells us it plans to run its SIEM in-house, 24/7,
          with two people, this is the math we walk through. Two people
          can cover business hours well. They can&apos;t also cover
          nights, weekends, holidays and sick days, and that gap is the
          main reason managed SIEM exists.
        </P>
        <H3>Costs That Never Make It Onto The Quote</H3>
        <P>
          Vendor pricing pages cover the license. These lines come from
          your own team&apos;s time and from contract terms, so the way to
          budget them is to estimate the hours, not to hunt for a list
          price.
        </P>
        <DataTable
          head={[
            "Hidden cost",
            "What drives it",
            "How to estimate it",
          ]}
          rows={[
            [
              "Deployment and onboarding",
              "Number of log sources and environments",
              "Engineer weeks to connect and validate each source, at your loaded hourly rate",
            ],
            [
              "Custom parsers",
              "In-house apps and legacy systems with no ready connector",
              "Sources times engineer days per parser. 15 custom sources at 3 days each is about $32,000 at an analyst's loaded rate of roughly $89 an hour",
            ],
            [
              "Detection tuning",
              "Noise level and how often sources change",
              "A recurring slice of an engineer's week, every week",
            ],
            [
              "Compliance reporting",
              "Number of audits and frameworks",
              "Hours of dashboard and evidence work before each audit",
            ],
            [
              "Training",
              "Number of admins and platform changes",
              "Courses and certifications per admin each year",
            ],
            [
              "Threat intelligence feeds",
              "Feature tier",
              "Priced separately by most vendors, built into some higher tiers",
            ],
            [
              "Overage, peak traffic and egress",
              "Contract terms",
              "Model incidents, audits and migrations as volume spikes",
            ],
          ]}
        />
        <P>
          Integrations are the line we see underestimated most often.
          Every in-house app and legacy system needs a parser, and nobody
          counts them during procurement. Count them before you ask for
          quotes, and the year-one surprise mostly disappears.
        </P>
        <H3>SIEM Implementation And Onboarding Cost</H3>
        <P>
          Implementation cost is mostly engineering time, so it scales
          with the number of log sources and environments rather than the
          vendor. These are our estimates in engineer weeks, priced at
          about $89 an hour, the fully loaded cost of a median-paid US
          security analyst. Outside partners bill at their own rates.
        </P>
        <DataTable
          head={[
            "Organization size",
            "Typical scope",
            "Engineer time",
            "Estimated one-time cost",
          ]}
          rows={[
            [
              "Small business",
              "10 to 20 standard sources, one environment",
              "2 to 4 weeks",
              "About $7,000 to $14,000",
            ],
            [
              "Mid-market",
              "30 to 60 sources, a few custom parsers, cloud and on premises",
              "6 to 12 weeks",
              "About $21,000 to $43,000",
            ],
            [
              "Enterprise",
              "100+ sources, many custom parsers, several business units",
              "24 to 72 engineer weeks across a team",
              "About $85,000 to $256,000",
            ],
          ]}
        />
        <P>
          Cloud SIEMs cut the infrastructure work but not the source
          onboarding, so a cloud SIEM implementation lands in the same
          ranges for most organizations. Custom builds take longer up
          front, and ours typically go live in about 12 weeks.
        </P>
        <P>
          Moving from one SIEM to another adds three costs on top. You pay for both platforms while they run in parallel, you rebuild or translate every detection rule, and you move whatever historical logs your retention rules require. The safest way to keep these costs down is to migrate clients or business units one at a time and move the highest-volume log pipelines first, so the savings start before the old contract ends. The <A href="/blog/siem-migration-guide-zero-downtime">SIEM migration guide</A> walks through the sequence.
        </P>
        <H3>Three-Year Cost For One Company</H3>
        <P>
          A year-one quote hides two things, log growth and renewal terms.
          This table follows the same 300-person company for three years
          as its logs grow 30% a year, from 50 GB to 65 GB and then 84.5
          GB a day. Analysts are held at today&apos;s fully loaded cost,
          and one-time deployment is left out because it depends on your
          sources.
        </P>
        <DataTable
          head={[
            "Option",
            "Platform over 3 years",
            "People over 3 years",
            "3-year total",
            "Coverage",
          ]}
          rows={[
            [
              "Low-cost per GB (Elastic Security Serverless, Complete)",
              "$47,968",
              "$1,107,258 (2 analysts)",
              "About $1.16 million",
              "Business hours",
            ],
            [
              "Per employee at $16 a month",
              "$172,800",
              "$1,107,258 (2 analysts)",
              "About $1.28 million",
              "Business hours",
            ],
            [
              "Cloud per GB (Microsoft Sentinel pay-as-you-go)",
              "$313,115",
              "$1,107,258 (2 analysts)",
              "About $1.42 million",
              "Business hours",
            ],
            [
              "In-house 24/7 (Sentinel pay-as-you-go, 5 analysts)",
              "$313,115",
              "$2,768,145",
              "About $3.08 million",
              "24/7",
            ],
            [
              "Co-managed (Sentinel pay-as-you-go, 1 analyst, provider retainer of $5,000 to $10,000 a month)",
              "$313,115",
              "$553,629 plus $180,000 to $360,000",
              "About $1.05 million to $1.23 million",
              "24/7",
            ],
            [
              "Fully managed at $5,000 to $15,000 a month",
              "Included or passed through",
              "$180,000 to $540,000",
              "About $180,000 to $540,000",
              "24/7 triage",
            ],
          ]}
        />
        <P>
          Two things stand out. The per-GB platform lines grow every year
          with your logs, and Sentinel&apos;s platform cost rises 69%
          between year one and year three, while the per-employee line
          stays flat. And the co-managed row buys 24/7 coverage for less
          than the in-house rows pay for business hours, because a
          provider spreads its night shift across many clients. Staffing
          24/7 yourself costs two and a half to three times as much as
          co-managed coverage.
        </P>

        <H2 id="worth-it">Is A SIEM Worth The Cost?</H2>
        <P>
          For most US organizations that handle regulated data, yes. The
          case rests on breach exposure and compliance, not on the SIEM
          paying for itself in a spreadsheet.
        </P>
        <P>
          The 2026 edition of the most widely cited annual breach-cost
          study put the average US breach at $11.5 million and the global
          average at a record $4.99 million, up 12% in a year. That figure
          averages 602 breached organizations worldwide, and healthcare,
          the costliest industry in the study, averaged $6.6 million
          globally. A 200-person company won&apos;t face a $10 million
          breach by default, and it can&apos;t justify a $500,000-a-year
          SIEM program on that number alone.
        </P>
        <P>
          Compliance is the firmer argument. If a regulation already makes
          you keep and review logs, the real decision is which pricing
          model hurts least.
        </P>
        <H3>When You Don&apos;t Need To Pay For A SIEM Yet</H3>
        <P>
          A SIEM is a poor buy for some small companies. If your whole
          business runs on one productivity suite, every laptop already
          has endpoint protection and you pay for managed detection and
          response, a SIEM mostly repeats what you already have. Put that
          budget into MFA and response coverage first.
        </P>
        <P>
          It&apos;s time to budget for one when any of these is true.
        </P>
        <Bullets
          items={[
            "You take card payments, and PCI DSS Requirement 10 expects you to review audit logs.",
            "You handle health data, and the HIPAA Security Rule requires audit controls that record and examine system activity.",
            "You're working toward CMMC Level 2, which applies the NIST SP 800-171 audit and accountability controls.",
            "You run more separate systems than any single security tool can watch.",
          ]}
        />

        <H2 id="pricing-fit">Which Pricing Model Fits Your Company?</H2>
        <DataTable
          head={[
            "If you are",
            "Look first at",
            "Why",
          ]}
          rows={[
            [
              "A Microsoft 365 or Azure shop",
              "Microsoft Sentinel",
              "Free ingestion for key Microsoft security logs and native Defender integration",
            ],
            [
              "A small business with noisy logs and under 250 people",
              "A per-employee SIEM or managed SIEM",
              "Per-employee pricing takes log volume off the bill, and managed SIEM adds the analysts you don't have",
            ],
            [
              "An engineering-heavy team",
              "Elastic Security Serverless or an open-source SIEM",
              "The lowest platform cost, if you have engineers to build and run detections",
            ],
            [
              "Already a CrowdStrike endpoint customer",
              "Falcon Next-Gen SIEM",
              "Adds SIEM on the endpoint agent you already run",
            ],
            [
              "Already a Datadog customer",
              "Datadog Cloud SIEM",
              "Adds SIEM to the monitoring tool your engineers already use",
            ],
            [
              "A compliance-heavy enterprise on premises",
              "IBM QRadar or Splunk Enterprise Security",
              "Server-based or perpetual licensing and deep compliance content, with a quote-driven negotiation",
            ],
            [
              "An MSSP or anyone above 500 GB a day",
              "A custom-built platform you own",
              "Per-GB licenses multiply with every tenant, and at this scale owning the platform usually wins",
            ],
          ]}
        />
        <P>
          A rule of thumb helps here. If your log volume per employee is
          high, as in a small company with heavy firewall or cloud
          logging, favor per-employee or per-asset pricing. If it&apos;s
          low, as in a large office workforce with modest infrastructure,
          per-GB pricing is usually cheaper.
        </P>

        <H2 id="managed-siem-pricing">Managed SIEM Pricing</H2>
        <P>
          Managed SIEM, also sold as SIEM as a service, is a service where
          a provider runs the SIEM for you and supplies the analysts who
          monitor and triage its alerts. It usually costs $3,000 to $5,000
          a month for a small business and $5,000 to $15,000 a month for a
          mid-market company, depending on endpoints, log volume and how
          much of the night shift the provider covers.
        </P>
        <DataTable
          head={[
            "Organization size",
            "Endpoints",
            "Roughly this many employees",
            "Typical monthly cost",
            "Typical annual cost",
            "Usual coverage",
          ]}
          rows={[
            [
              "Small business",
              "Under 100",
              "Under 75",
              "$3,000 to $5,000",
              "$36,000 to $60,000",
              "Often business hours",
            ],
            [
              "Mid-market",
              "100 to 1,000",
              "75 to 750",
              "$5,000 to $15,000",
              "$60,000 to $180,000",
              "Usually 24/7 triage",
            ],
          ]}
        />
        <P>
          These are our estimates, in line with published figures of about
          $5,000 to $10,000 a month for a typical managed SIEM contract.
          Enterprise contracts are almost always quoted individually. The
          headcount column assumes roughly 1.3 endpoints per employee, so
          adjust it if you run many servers. Retention and the number of
          custom log sources will move your quote too.
        </P>
        <H3>How Providers Bill For Managed SIEM</H3>
        <DataTable
          head={[
            "Managed SIEM pricing model",
            "Typical rate",
            "Works best for",
          ]}
          rows={[
            [
              "Per endpoint or asset",
              "$8 to $25 per endpoint a month for mainstream detection and response, up to about $45 for enterprise tiers",
              "Device-heavy environments",
            ],
            [
              "Per GB of data",
              "Usually by quote, based on daily GB or events per second",
              "Low-volume, high-endpoint environments",
            ],
            [
              "Per user",
              "About $8 to $15 per user a month for SOC monitoring, and $50 to $200 for broad managed security bundles",
              "Organizations with several devices per person",
            ],
            [
              "Flat monthly retainer",
              "$5,000 to $25,000 a month for mid-market co-managed retainers",
              "Teams that want one fixed number",
            ],
            [
              "Hybrid",
              "Per asset plus a per-GB overage",
              "Mixed environments",
            ],
          ]}
        />
        <H3>Your SIEM Or Theirs</H3>
        <DataTable
          head={[
            "Setup",
            "How you're billed",
            "What happens if you switch providers",
          ]}
          rows={[
            [
              "Provider's SIEM",
              "One monthly fee that bundles the license, hosting and analysts",
              "Your detection rules and log history may stay behind unless the contract says otherwise",
            ],
            [
              "Your SIEM, their analysts",
              "You pay the SIEM license directly, and the provider charges for monitoring and tuning",
              "You keep the platform, the rules and the data, and only the service changes",
            ],
          ]}
        />
        <P>
          The three-year table above shows the cost gap between staffing 24/7 yourself and buying it. What you give up is control, and that depends on whose SIEM it is. The provider-owned option is usually the easiest to start with and the hardest to leave. If you expect to grow, or you&apos;re an <A href="/blog/what-is-an-mssp">MSSP</A>, price the exit before you sign.
        </P>
        <H3>What&apos;s Usually In A Managed SIEM Quote</H3>
        <DataTable
          head={[
            "Usually included",
            "Often costs extra",
          ]}
          rows={[
            [
              "SIEM license and hosting",
              "Custom detection rules and heavy tuning",
            ],
            [
              "Onboarding for standard log sources",
              "Incident response beyond first triage",
            ],
            [
              "Alert triage, business hours or 24/7",
              "Threat hunting",
            ],
            [
              "Monthly or compliance reporting",
              "Retention past the default window (commonly 90 days to a year)",
            ],
            [
              "",
              "Integrations for in-house or legacy apps",
            ],
          ]}
        />
        <P>
          Also ask what happens when an alert fires at night. Some
          providers only log a ticket for your team to pick up in the
          morning, and others will isolate the device or disable the
          account straight away. Cheaper 24/7 plans often stop at the
          ticket, so get response authority and response times written
          into the contract.
        </P>
        <h3
          id="budgeting"
          className="scroll-mt-28 pt-8 text-[17px] font-semibold leading-snug text-bright"
        >
          How To Budget For Managed SIEM
        </h3>
        <Numbered
          items={[
            <><Strong>Count your billing units.</Strong> Endpoints, servers, cloud workloads, employees and log sources. Measure your average and peak daily log volume, since the peak matters more than you&apos;d think.</>,
            <><Strong>Decide on coverage.</Strong> Business-hours coverage is much cheaper than 24/7, but most regulated organizations can&apos;t get away with it.</>,
            <><Strong>Set retention to the longest requirement you face.</Strong></>,
            <><Strong>Apply each provider&apos;s unit price.</Strong> For example, 400 endpoints at $25 is $10,000 a month.</>,
            <><Strong>Add the exclusions</Strong> from the table above.</>,
            <><Strong>Stress-test for growth.</Strong> Rerun everything at +30% and +50% volume, because some pricing models hold up and others fall apart.</>,
          ]}
        />

        <H2 id="owning">When Owning Your SIEM Costs Less</H2>
        <P>
          We build custom SIEM platforms, so weigh our view accordingly.
          For most small teams a custom build is the wrong answer, and
          we&apos;ll say so on the first call.
        </P>
        <P>
          Where it does make sense is at scale. At 500 GB a day, a cloud SIEM commitment tier can cost $1,265 a day, or about $1.39 million in license fees over three years if volume stays flat. If volume grows 30% a year at the same effective rate, those three years cost about $1.84 million. A <A href="/services/custom-siem-development">custom-built SIEM</A> you own replaces that with a one-time build, quoted for your log volume and tenants, and no per-GB license afterward.
        </P>
        <P>
          Both options still need analysts and infrastructure, so compare
          those lines too. On the platforms we&apos;ve built, most clients
          reach breakeven within 12 to 18 months, and the gap widens every
          year after because the cost no longer rises with data volume.
        </P>
        <CtaCard
          title="Get A Fixed-Price Estimate For A SIEM You Own"
          body="Tell us your daily log volume and tenant count. WhyCrew quotes a one-time build fee before any work starts, with source code and infrastructure handed over at the end."
        >
          <Button href="/services/custom-siem-development">Get A Fixed-Price Estimate</Button>
        </CtaCard>

        <H2 id="reduce-cost">How To Reduce SIEM Costs Without Losing Visibility</H2>
        <P>
          The most reliable way to reduce SIEM cost is to send less
          low-value data to the expensive analytics tier, rather than
          collecting less data. Cutting what you collect saves money but
          leaves blind spots, and you only find them when an investigation
          needs the logs you dropped.
        </P>
        <Numbered
          items={[
            <><Strong>Filter and route data in a pipeline.</Strong> A security data pipeline strips duplicate fields and noisy events before they reach the SIEM, and sends the raw copy to cheap storage.</>,
            <><Strong>Tier your data.</Strong> Send each log source to the tier the table above suggests, so only data your detections read pays analytics-tier rates.</>,
            <><Strong>Right-size your commitments.</Strong> Once daily volume is stable, a commitment tier is the easiest saving available.</>,
            <><Strong>Match retention to the actual requirement.</Strong> Keep the searchable window as short as your regulations and investigations allow, and archive the rest.</>,
            <><Strong>Check detections against sources.</Strong> If no detection rule or investigation ever touches a log source, ask why it&apos;s in the SIEM at all.</>,
            <><Strong>Consolidate tools.</Strong> Two or three overlapping SIEM, log and XDR tools means paying twice for licenses and twice for the people who manage them.</>,
            <><Strong>Negotiate before you sign.</Strong> Multi-year rate locks and a cap on renewal increases are easiest to win before the contract exists.</>,
          ]}
        />
        <P>
          At high volumes, a security data lake with detections running on
          top can cost far less than a SIEM that keeps everything in hot
          storage. It takes more engineering to run, so the savings are
          only real if you have, or can hire, the people to operate it.
        </P>
        <CtaCard
          title="Not Sure Which Pricing Model Fits Your Log Volume?"
          body="Bring your quotes and your daily GB numbers to a call with a WhyCrew engineer. We will show you where the bill grows over three years and which option holds up."
        >
          <Button href="/contact">Book A Strategy Call</Button>
        </CtaCard>

        <H2 id="faq">FAQs</H2>
        <div className="mt-6">
          <FaqAccordion faqs={FAQS} columns={1} />
        </div>
      </ArticleShell>
    </>
  );
}
