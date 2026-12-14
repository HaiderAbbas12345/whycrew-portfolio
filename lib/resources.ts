/**
 * Central resource library — structure only.
 *
 * Currently scoped to Blog. Case Studies and White Papers were removed while
 * they had no entries: an empty tab is a thin, contentless view for crawlers.
 * They — and the wider set from the site architecture (Technical Guides, SOC
 * Templates, ROI Calculators, Compliance Checklists, API Docs) — come back by
 * adding them to RESOURCE_TYPES and RESOURCE_TAB_SLUGS below, once there is
 * something to put in them.
 *
 * ---------------------------------------------------------------------------
 * ADDING CONTENT
 * ---------------------------------------------------------------------------
 * `RESOURCES` is intentionally empty. The page renders the full layout from it
 * — tabs, topic filters, search, counts and pagination all derive from this
 * array, so adding an entry is the only step needed to populate the page.
 *
 * Minimum viable entry:
 *
 *   {
 *     id: "wp-mssp-guide-nis2",              // unique, stable, kebab-case
 *     type: "Blog",                          // must be one of RESOURCE_TYPES
 *     topics: ["NIS2", "MSSP & White-Label"],// zero or more RESOURCE_TOPICS
 *     title: "The MSSP's Guide to NIS2",
 *     summary: "One or two sentences shown on the card.",
 *     format: "PDF",                         // "8 min read" | "XLSX" | "Interactive" | …
 *     status: "live",                        // "planned" renders a non-clickable
 *     href: "/resources/mssp-guide-nis2",    //   "Coming soon" card and needs no href
 *   }
 *
 * Optional: `date` (ISO, shown on live items), `gated: true` (marks it as
 * requiring an email), `featured: true` (reserved — see note on the field).
 *
 * To add a whole new category, add it to RESOURCE_TYPES and give it a slug in
 * RESOURCE_TAB_SLUGS; the tab, its count, and its filter appear automatically.
 * Same for RESOURCE_TOPICS.
 * ---------------------------------------------------------------------------
 */

/**
 * Live categories. Only categories that actually have entries belong here —
 * a tab with a zero count is an empty page for a crawler to index.
 */
export const RESOURCE_TYPES = ["Blog", "Case Study"] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];

/* --------------------------------------------------------------- tab URLs */

/**
 * Query parameter mirroring the active type tab on /resources.
 *
 * "All" is the default and carries no parameter, so the unfiltered page stays
 * a bare /resources — which is also its canonical URL.
 */
export const RESOURCE_TAB_PARAM = "resources_tab";

/**
 * Public slug per category. Kept separate from the display name so a tab can
 * be renamed without breaking links people have already shared.
 */
export const RESOURCE_TAB_SLUGS: Record<ResourceType, string> = {
  Blog: "blog_posts",
  "Case Study": "case_studies",
};

/**
 * Resolves a `?resources_tab=` value to a tab. Anything unrecognised — a typo,
 * or a link to a category that has since been removed — falls back to "All"
 * rather than showing an empty grid.
 */
export const tabSlugToType = (slug: string | null): ResourceType | "All" => {
  if (!slug) return "All";
  const match = (Object.keys(RESOURCE_TAB_SLUGS) as ResourceType[]).find(
    (t) => RESOURCE_TAB_SLUGS[t] === slug
  );
  return match ?? "All";
};

export const RESOURCE_TOPICS = [
  "SIEM & SOAR",
  "AI SOC Automation",
  "MSSP & White-Label",
  "NIS2",
  "DORA",
  "GDPR",
  "NCA ECC",
  "SAMA CSF",
  "Migration",
  "Multi-Tenancy",
  "Platform Ownership",
] as const;

export type ResourceTopic = (typeof RESOURCE_TOPICS)[number];

export interface Resource {
  id: string;
  type: ResourceType;
  topics: ResourceTopic[];
  title: string;
  summary: string;
  /** "8 min read", "PDF", "XLSX", "Interactive" — shown next to the type label */
  format: string;
  status: "live" | "planned";
  /** Required once status is "live". */
  href?: string;
  /**
   * Overrides the type label shown on the card (e.g. an entry living at
   * /resources/... rather than /blog/...). Doesn't affect the tab it's
   * grouped under, filtering, or counts — those still key off `type`.
   */
  badgeLabel?: string;
  /** ISO date, shown on live items. */
  date?: string;
  /**
   * Reserved for a featured strip above the grid. Nothing renders it yet —
   * setting it today has no effect.
   */
  featured?: boolean;
  /** Marks the item as requiring an email to download. */
  gated?: boolean;
}

/**
 * Published resources. Blog entries mirror `POSTS` in lib/blog.ts — the article
 * itself lives at app/blog/<slug>/page.tsx and this entry is what surfaces it
 * on the hub.
 */
export const RESOURCES: Resource[] = [
  {
    id: "blog-siem-cost-licensing-vs-custom-built",
    type: "Blog",
    topics: ["SIEM & SOAR", "Platform Ownership"],
    title: "SIEM Cost And Pricing In 2026: What You'll Actually Pay",
    summary:
      "SIEM cost runs $30K to $200K a year for small businesses and $1M+ for enterprises. Compare 2026 prices from 13 vendors and managed SIEM monthly costs.",
    format: "25 min read",
    status: "live",
    href: "/blog/siem-cost-licensing-vs-custom-built",
    date: "2026-11-11",
  },
  {
    id: "blog-open-source-vs-custom-built-siem",
    type: "Blog",
    topics: ["SIEM & SOAR", "Platform Ownership", "MSSP & White-Label"],
    title: "Open-Source vs. Custom-Built SIEM: The Real Trade-off",
    summary:
      "Open-source SIEMs remove licensing fees but move the cost to engineering, infrastructure, and maintenance. Where multi-tenancy, compliance, and detection quality separate the two models — and which fits which environment.",
    format: "8 min read",
    status: "live",
    href: "/blog/open-source-vs-custom-built-siem",
    date: "2026-08-20",
  },
  {
    id: "blog-siem-migration-guide-zero-downtime",
    type: "Blog",
    topics: ["SIEM & SOAR", "Migration", "Platform Ownership"],
    title: "SIEM Migration Guide: Move Off Legacy With Zero Downtime",
    summary:
      "A zero-downtime switch means running both systems on live traffic until the new one catches the same threats. The seven phases, the three risks that break migrations, and why MSSPs should move one client at a time.",
    format: "8 min read",
    status: "live",
    href: "/blog/siem-migration-guide-zero-downtime",
    date: "2026-08-21",
  },
  {
    id: "blog-multi-tenant-siem-architecture-mssps",
    type: "Blog",
    topics: ["SIEM & SOAR", "MSSP & White-Label", "Multi-Tenancy"],
    title: "Multi-Tenant SIEM for MSSPs: A Full Guide",
    summary:
      "One platform serving every client, with each tenant's data, rules, and dashboards fully separated. How isolation, layered detection, branding, and data residency should be designed — and when a custom build beats a vendor platform.",
    format: "9 min read",
    status: "live",
    href: "/blog/multi-tenant-siem-architecture-mssps",
    date: "2026-08-25",
  },
  {
    id: "blog-siem-nis2-dora-compliance",
    type: "Blog",
    topics: ["SIEM & SOAR", "NIS2", "DORA"],
    title: "SIEM for NIS2 & DORA Compliance: What Your Platform Must Deliver",
    summary:
      "NIS2 gives you 24 hours to file a first report; DORA gives you 4. The five capabilities a compliant platform needs — rule-tied detection, automated reporting, tamper-proof records, EU residency, and test evidence — and the three gaps that show up repeatedly in bought SIEMs.",
    format: "9 min read",
    status: "live",
    href: "/blog/siem-nis2-dora-compliance",
    date: "2026-08-27",
  },
  {
    id: "blog-soar-playbooks-explained",
    type: "Blog",
    topics: ["SIEM & SOAR", "AI SOC Automation", "MSSP & White-Label"],
    title: "What Is a SOAR Playbook in Incident Response? (With Examples)",
    summary:
      "A SOAR playbook runs a predefined response the moment an alert fires and logs every step it takes. How playbooks work, 12 step-by-step examples, which alerts to automate first, and what changes when MSSPs run them across many clients.",
    format: "18 min read",
    status: "live",
    href: "/blog/soar-playbooks-explained",
    date: "2026-09-01",
  },
  {
    id: "blog-what-is-siem",
    type: "Blog",
    topics: ["SIEM & SOAR", "Platform Ownership", "NIS2", "DORA"],
    title: "What Is SIEM? Meaning, How It Works & Examples",
    summary:
      "SIEM collects log and event data from across your environment, correlates related events, and alerts analysts to threats in real time. How the five-step pipeline works, a worked brute-force example, the six architecture layers, MITRE ATT&CK use cases, and how SIEM compares with SOC, SOAR, XDR, and EDR.",
    format: "14 min read",
    status: "live",
    href: "/blog/what-is-siem",
    date: "2026-10-15",
  },
  {
    id: "blog-what-is-soar",
    type: "Blog",
    topics: ["SIEM & SOAR", "AI SOC Automation", "NIS2", "DORA"],
    title: "What Is SOAR? Security Orchestration, Automation, and Response Explained",
    summary:
      "SOAR turns a detection into a logged response in seconds by orchestrating your existing tools with predefined playbooks. What it automates, where it breaks down in practice, and what separates a SOAR license from a SOAR program that actually cuts workload.",
    format: "11 min read",
    status: "live",
    href: "/blog/what-is-soar",
    date: "2026-09-10",
  },
  {
    id: "blog-nca-ecc-vs-sama-csf",
    type: "Blog",
    topics: ["NCA ECC", "SAMA CSF", "SIEM & SOAR", "MSSP & White-Label"],
    title: "NCA ECC vs SAMA CSF: Which Saudi Cybersecurity Rule Applies to You?",
    summary:
      "Two regulators, two rulebooks, no shared pass. The three-step check for which rule applies, the two cases where you need both, and the mistakes that cost firms the most time.",
    format: "10 min read",
    status: "live",
    href: "/blog/nca-ecc-vs-sama-csf",
    date: "2026-09-15",
  },
  {
    id: "blog-on-premise-ai-soc-automation-vs-cloud-security-copilot",
    type: "Blog",
    topics: ["AI SOC Automation", "SIEM & SOAR", "NIS2", "DORA", "GDPR"],
    title:
      "On-Premise AI SOC Automation: Why Keeping AI In-House Beats a Cloud Security Copilot",
    summary:
      "A cloud copilot sends your logs, alerts and weak spots to someone else's servers. A private LLM keeps them inside your perimeter. The hidden risks, the three deployment setups, a six-step build plan, and a decision checklist.",
    format: "13 min read",
    status: "live",
    href: "/blog/on-premise-ai-soc-automation-vs-cloud-security-copilot",
    date: "2026-09-16",
  },
  {
    id: "blog-soc-analyst-tiers-tier-1-2-3",
    type: "Blog",
    topics: ["AI SOC Automation", "SIEM & SOAR"],
    title:
      "SOC Tiers Explained, Tier 1 Vs Tier 2 Vs Tier 3 (L1, L2, L3) Analysts",
    summary:
      "SOC tiers are the three hierarchical levels a Security Operations Center uses to split analyst work by task complexity, experience and responsibility. Tier 1 (L1) triages alerts, Tier 2 (L2) investigates and responds to escalated incidents, and Tier 3 (L3) leads threat hunting, malware analysis and detection engineering.",
    format: "12 min read",
    status: "live",
    href: "/blog/soc-analyst-tiers-tier-1-2-3",
    date: "2026-09-18",
  },
  {
    id: "blog-ai-soc-analyst-vs-tier-1-analyst",
    type: "Blog",
    topics: ["AI SOC Automation", "SIEM & SOAR"],
    title:
      "AI SOC Analyst Vs. Traditional Tier-1 Analyst: What Actually Changes",
    summary:
      "AI handles about 70-80% of first-pass triage. A Tier-1 human still owns the unclear cases, the business-risk calls, and the accountability. Where the split actually falls, and where the L1 automation ceiling sits.",
    format: "9 min read",
    status: "live",
    href: "/blog/ai-soc-analyst-vs-tier-1-analyst",
    date: "2026-09-21",
  },
  {
    id: "blog-ai-soc-automation-guide",
    type: "Blog",
    topics: ["AI SOC Automation", "SIEM & SOAR"],
    title:
      "AI SOC Automation: The Complete Guide To Automating Security Operations (Without Losing Control)",
    summary:
      "What AI SOC automation automates well, what still needs a human, and a reversibility test for deciding which is which. The five-stage workflow, Tier 1 and Tier 2 automation, platform evaluation criteria, governance, and a phased rollout.",
    format: "17 min read",
    status: "live",
    href: "/resources/ai-soc-automation-guide",
    date: "2026-09-23",
    badgeLabel: "Resources",
  },
  {
    id: "blog-soc-analyst-burnout",
    type: "Blog",
    topics: ["AI SOC Automation", "SIEM & SOAR", "MSSP & White-Label"],
    title: "SOC Analyst Burnout: Why Tier-1 Teams Quit and How to Fix It",
    summary:
      "Tier-1 burnout comes from how the job is built, not from headcount: alerts with no context, tool sprawl, speed-over-accuracy metrics, and no growth path. The warning signs, what it does to MTTD and MTTR, and the structural fixes that keep analysts.",
    format: "13 min read",
    status: "live",
    href: "/blog/soc-analyst-burnout",
    date: "2026-09-28",
  },
  {
    id: "blog-what-is-ai-soc",
    type: "Blog",
    topics: ["AI SOC Automation", "SIEM & SOAR", "NIS2", "DORA"],
    title: "What Is an AI SOC? Agentic AI, Architecture & Compliance Guide",
    summary:
      "What an AI SOC is and how it differs from AI bolted onto a tool: agentic AI vs. GenAI, autonomy levels per action type, SOAR vs. AI SOC, the five-layer architecture, the maturity model, and the audit trail regulators expect.",
    format: "14 min read",
    status: "live",
    href: "/blog/what-is-ai-soc",
    date: "2026-09-30",
  },
  {
    id: "blog-mssp-infrastructure-optimization",
    type: "Blog",
    topics: ["MSSP & White-Label", "SIEM & SOAR", "AI SOC Automation"],
    title: "How MSSPs Cut Infrastructure Costs Without Losing Detection",
    summary:
      "How managed security providers cut SIEM costs, automate Tier 1 triage, and grow margin with every client they add.",
    format: "11 min read",
    status: "live",
    href: "/blog/mssp-infrastructure-optimization",
    date: "2026-10-06",
  },
  {
    id: "blog-open-source-siem",
    type: "Blog",
    topics: ["SIEM & SOAR", "Platform Ownership", "MSSP & White-Label"],
    title: "Open Source SIEM: The Best Free SIEM Tools and Systems Compared",
    summary:
      "The seven free and open source SIEM tools worth a look, from Wazuh and Security Onion to OpenSearch Security Analytics. Licenses, what they really cost to run, and when a free SIEM stops being enough.",
    format: "27 min read",
    status: "live",
    href: "/blog/open-source-siem",
    date: "2026-10-12",
  },
  {
    id: "blog-what-is-an-mssp",
    type: "Blog",
    topics: ["MSSP & White-Label", "SIEM & SOAR", "Platform Ownership"],
    title:
      "What Is An MSSP? Managed Security Service Providers Explained (2026 Guide)",
    summary:
      "An MSSP is an outsourced security team that monitors and protects your systems 24/7 from a shared SOC. What MSSPs do, how they compare with an MSP, a SOC, and an MDR provider, 2026 US pricing, compliance by industry, and how to choose one.",
    format: "19 min read",
    status: "live",
    href: "/blog/what-is-an-mssp",
    date: "2026-10-19",
  },
  {
    id: "blog-mssp-pricing",
    type: "Blog",
    topics: ["MSSP & White-Label", "Platform Ownership"],
    title: "MSSP Pricing 2026: What Managed Security Services Cost",
    summary:
      "Most small and mid-size US businesses pay $2,000 to $25,000 a month for managed security in 2026. A 2026 price list, cost by company size, the six pricing models, published vendor rates, what costs extra, and a free MSSP pricing calculator.",
    format: "12 min read",
    status: "live",
    href: "/blog/mssp-pricing",
    date: "2026-10-21",
  },
  {
    id: "blog-mdr-vs-mssp",
    type: "Blog",
    topics: ["MSSP & White-Label", "SIEM & SOAR"],
    title: "MDR vs MSSP: Core Technical Differences Explained",
    summary:
      "MDR stops threats; an MSSP alerts you. Compare MDR vs MSSP on response, cost ($20–$30 per user), pros and cons, and which fits your business.",
    format: "11 min read",
    status: "live",
    href: "/blog/mdr-vs-mssp",
    date: "2026-10-26",
  },
  {
    id: "blog-msp-vs-mssp",
    type: "Blog",
    topics: ["MSSP & White-Label", "SIEM & SOAR"],
    title: "MSP Vs MSSP: What Is The Difference And Which Do You Need?",
    summary:
      "MSP vs MSSP made simple. One keeps your IT running and the other stops attackers 24/7. Learn what each really does and when you need both.",
    format: "17 min read",
    status: "live",
    href: "/blog/msp-vs-mssp",
    date: "2026-10-28",
  },
  {
    id: "blog-mssp-vs-soc",
    type: "Blog",
    topics: ["MSSP & White-Label", "SIEM & SOAR"],
    title: "MSSP Vs SOC: Key Differences, Costs And How To Choose (2026)",
    summary:
      "What is MSSP vs SOC? An MSSP is a provider, a SOC is the team that watches your systems. See cost, control, 24/7 coverage and how to choose.",
    format: "14 min read",
    status: "live",
    href: "/blog/mssp-vs-soc",
    date: "2026-11-05",
  },
  {
    id: "blog-mssp-vs-soar",
    type: "Blog",
    topics: ["MSSP & White-Label", "SIEM & SOAR"],
    title: "MSSP Vs SOAR: What Is The Difference And Which Do You Need?",
    summary:
      "MSSP vs SOAR compared on cost, 24/7 coverage, limits and how MSSPs use SOAR, so you pick the right security model for your business.",
    format: "10 min read",
    status: "live",
    href: "/blog/mssp-vs-soar",
    date: "2026-11-12",
  },
  {
    id: "blog-self-hosted-siem-system",
    type: "Blog",
    topics: ["SIEM & SOAR", "Platform Ownership"],
    title: "How To Build A Self-Hosted SIEM: Tools, Requirements And Setup",
    summary:
      "Self-hosted SIEM guide for beginners. Build one on Linux with Wazuh, deploy agents, add syslog, FIM and rules, then test it with simulated attacks.",
    format: "10 min read",
    status: "live",
    href: "/blog/self-hosted-siem-system",
    date: "2026-11-16",
  },
  {
    id: "blog-soc-as-a-service",
    type: "Blog",
    topics: ["SIEM & SOAR", "MSSP & White-Label"],
    title: "What Is SOC As A Service (SOCaaS) And How Does It Work?",
    summary:
      "SOC as a service gives you 24/7 threat monitoring, detection and incident response from an outside security team. Learn how it works, what it covers, its benefits and its trade-offs.",
    format: "10 min read",
    status: "live",
    href: "/blog/soc-as-a-service",
    date: "2026-11-26",
  },
  {
    id: "blog-what-is-a-soc",
    type: "Blog",
    topics: ["SIEM & SOAR", "MSSP & White-Label"],
    title: "What Is A SOC? Security Operations Center Meaning And How It Works",
    summary:
      "SOC meaning in cyber security, explained by engineers. Follow one alert through a security operations center and see how attacks get stopped.",
    format: "11 min read",
    status: "live",
    href: "/blog/what-is-a-soc",
    date: "2026-12-03",
  },
  {
    id: "blog-soc-as-a-service-for-mssp",
    type: "Blog",
    topics: ["MSSP & White-Label", "SIEM & SOAR", "Platform Ownership"],
    title: "SOC As A Service For MSSP Explained, From Delivery Models To Real Costs",
    summary:
      "Every new client raises your SOC platform bill. See how SOC as a service for MSSP pricing grows and the signs it’s time to own your platform.",
    format: "11 min read",
    status: "live",
    href: "/blog/soc-as-a-service-for-mssp",
    date: "2026-12-09",
  },
  {
    id: "cs-siem-rent-to-owned-platform",
    type: "Case Study",
    topics: ["SIEM & SOAR", "Platform Ownership", "MSSP & White-Label"],
    title: "From SIEM Rent to an Owned Security Platform",
    summary:
      "A growing MSSP was paying more for its SIEM with every client it won. Moving to an owned, multi-tenant platform removed the per-gigabyte pricing curve and returned $270K across 24 months.",
    format: "4 min read",
    status: "live",
    href: "/case-studies/siem-rent-to-owned-platform",
    date: "2026-09-07",
  },
  {
    id: "cs-mssp-engineering-capacity-pod",
    type: "Case Study",
    topics: ["SIEM & SOAR", "MSSP & White-Label"],
    title: "Scaling MSSP Engineering Without Scaling Headcount",
    summary:
      "A growing MSSP had one engineer covering work that realistically needed three or four. An embedded WhyCrew engineering pod consolidated detection, ingestion, and automation under one team, shipping production work in 10 days.",
    format: "3 min read",
    status: "live",
    href: "/case-studies/mssp-engineering-capacity-pod",
    date: "2026-09-08",
  },
  {
    id: "cs-owned-threat-intelligence-pipeline",
    type: "Case Study",
    topics: ["SIEM & SOAR", "Platform Ownership"],
    title: "Replacing a Rented Threat-Intel Feed With an Owned Pipeline",
    summary:
      "A regional SOC paid $40K a year for a commercial threat-intel feed that still left analysts checking domains and hashes by hand. An owned ingestion and enrichment pipeline cut manual triage by 80%.",
    format: "3 min read",
    status: "live",
    href: "/case-studies/owned-threat-intelligence-pipeline",
    date: "2026-09-08",
  },
  {
    id: "cs-in-house-dark-web-monitoring",
    type: "Case Study",
    topics: ["Platform Ownership", "SIEM & SOAR"],
    title: "Bringing Identity Monitoring In-House to Escape a Capped Vendor",
    summary:
      "A cybersecurity provider paid $180K a year for dark-web monitoring capped by API limits and delayed alerts. A proprietary collection pipeline, deployed in six weeks, removed the caps entirely.",
    format: "3 min read",
    status: "live",
    href: "/case-studies/in-house-dark-web-monitoring",
    date: "2026-09-08",
  },
];

/* ------------------------------------------------------------------ helpers */

export const countByType = (items: Resource[]) => {
  const counts = new Map<string, number>();
  for (const r of items) counts.set(r.type, (counts.get(r.type) ?? 0) + 1);
  return counts;
};

export const liveResources = (items: Resource[]) =>
  items.filter((r) => r.status === "live");
