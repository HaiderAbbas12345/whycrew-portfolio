/**
 * Blog registry.
 *
 * Posts live at /blog/<slug> as their own route folder under app/blog/, and
 * register their metadata here so the Resources hub, the sitemap, and the
 * article JSON-LD all read from one place. A content doc whose slug names
 * /resources/ instead sets `section: "resources"`, and its route folder lives
 * under app/resources/.
 *
 * To publish a post:
 *   1. add an entry to POSTS below
 *   2. create app/blog/<slug>/page.tsx using <ArticleShell>
 *   3. add a matching { type: "Blog", status: "live" } entry in lib/resources.ts
 */

export interface BlogPost {
  slug: string;
  /** <h1> on the page. */
  title: string;
  /** Exact <title> from the content doc. */
  metaTitle: string;
  /** Exact meta description from the content doc. */
  metaDescription: string;
  /** Card summary on the Resources hub. */
  summary: string;
  /** ISO date. */
  datePublished: string;
  dateModified?: string;
  readTime: string;
  topics: string[];
  /** Content cluster this belongs to, used for related-post grouping. */
  cluster: string;
  /**
   * Route prefix. Omitted means /blog; set to "resources" when the content
   * doc's slug puts the article under /resources/.
   */
  section?: "blog" | "resources";
  /**
   * Last breadcrumb — the page's short title. Kept separate from the slug so
   * the trail and the BreadcrumbList JSON-LD read as a name ("What Is SIEM?")
   * rather than a lowercased URL fragment.
   */
  crumb: string;
  /** Author slug from lib/authors.ts; omitted means WhyCrew Engineers. */
  author?: string;
  /**
   * Reviewed switch. Omitted means reviewed by DEFAULT_REVIEWER (Yasir
   * Abbas); false drops "Reviewed by" from the byline, the REVIEWED BY block
   * and the reviewedBy schema.
   */
  reviewed?: boolean;
}

export const POSTS: BlogPost[] = [
  {
    slug: "siem-cost-licensing-vs-custom-built",
    crumb: "SIEM Cost and Pricing",
    title: "SIEM Cost And Pricing In 2027, What You'll Actually Pay",
    metaTitle: "How Much Does A SIEM Cost In 2027? Pricing And Total Cost",
    metaDescription:
      "SIEM cost runs $1,000 to $5,000 a month for small teams before staff. Compare Sentinel, Splunk, Elastic and 10 more, plus managed SIEM and 3-year TCO.",
    summary:
      "SIEM cost runs $1,000 to $5,000 a month for small teams before staff. Compare Sentinel, Splunk, Elastic and 10 more, plus managed SIEM and 3-year TCO.",
    datePublished: "2026-08-18",
    dateModified: "2026-12-14",
    readTime: "28 min read",
    topics: ["SIEM & SOAR", "Platform Ownership"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "open-source-vs-custom-built-siem",
    crumb: "Open-Source vs. Custom-Built SIEM",
    title: "Open-Source vs. Custom-Built SIEM: The Real Trade-off",
    metaTitle: "Open-Source vs. Custom-Built SIEM: Key Facts",
    metaDescription:
      "Open-source SIEMs cut licensing costs but shift the burden to your team. Custom-built SIEMs offer full platform ownership. See the breakdown.",
    summary:
      "Open-source SIEMs remove licensing fees but move the cost to engineering, infrastructure, and maintenance. Where multi-tenancy, compliance, and detection quality separate the two models — and which fits which environment.",
    datePublished: "2026-08-20",
    readTime: "8 min read",
    topics: ["SIEM & SOAR", "Platform Ownership", "MSSP & White-Label"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "siem-migration-guide-zero-downtime",
    crumb: "SIEM Migration Guide",
    title: "SIEM Migration Guide: Move Off Legacy With Zero Downtime",
    metaTitle: "SIEM Migration: Move Off Legacy With Zero Downtime",
    metaDescription:
      "Migrating a SIEM feels risky but does not have to be. Learn a zero-downtime approach that protects coverage, data, and detection during the switch.",
    summary:
      "A zero-downtime switch means running both systems on live traffic until the new one catches the same threats. The seven phases, the three risks that break migrations, and why MSSPs should move one client at a time.",
    datePublished: "2026-08-21",
    dateModified: "2026-10-23",
    readTime: "8 min read",
    topics: ["SIEM & SOAR", "Migration", "Platform Ownership"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "multi-tenant-siem-architecture-mssps",
    crumb: "Multi-Tenant SIEM for MSSPs",
    title: "Multi-Tenant SIEM for MSSPs: A Full Guide",
    metaTitle: "Multi-Tenant SIEM Architecture for MSSP: A Full Guide",
    metaDescription:
      "Learn how multi-tenant SIEM helps MSSPs manage all clients from one platform, cut costs, and keep data fully separate, without the chaos.",
    summary:
      "One platform serving every client, with each tenant's data, rules, and dashboards fully separated. How isolation, layered detection, branding, and data residency should be designed — and when a custom build beats a vendor platform.",
    datePublished: "2026-08-25",
    readTime: "9 min read",
    topics: ["SIEM & SOAR", "MSSP & White-Label", "Multi-Tenancy"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "siem-nis2-dora-compliance",
    crumb: "SIEM for NIS2 & DORA Compliance",
    title: "SIEM for NIS2 & DORA Compliance: What Your Platform Must Deliver",
    metaTitle: "SIEM for NIS2 & DORA Compliance: A Guide",
    metaDescription:
      "Does your SIEM meet NIS2 and DORA requirements? See the 5 things a compliant platform must deliver, and where most tools fall short.",
    summary:
      "NIS2 gives you 24 hours to file a first report; DORA gives you 4. The five capabilities a compliant platform needs — rule-tied detection, automated reporting, tamper-proof records, EU residency, and test evidence — and the three gaps that show up repeatedly in bought SIEMs.",
    datePublished: "2026-08-27",
    readTime: "9 min read",
    topics: ["SIEM & SOAR", "NIS2", "DORA"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "soar-playbooks-explained",
    crumb: "SOAR Playbooks",
    title: "What Is a SOAR Playbook in Incident Response? (With 17 Examples)",
    metaTitle: "What Is a SOAR Playbook? 17 Incident Response Examples",
    metaDescription:
      "A SOAR playbook automates incident response from alert to handoff. See 17 real examples, an approval matrix and a phishing template you can copy.",
    summary:
      "A SOAR playbook runs a predefined response the moment an alert fires and logs every step. How playbooks work, 17 step-by-step examples, an approval matrix for what to automate, a phishing playbook template you can copy, and what changes when MSSPs run them across many clients.",
    datePublished: "2026-10-13",
    dateModified: "2026-12-17",
    readTime: "20 min read",
    topics: ["SIEM & SOAR", "AI SOC Automation", "MSSP & White-Label"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "what-is-soar",
    crumb: "What Is SOAR?",
    title: "What Is SOAR? Security Orchestration, Automation, and Response Explained",
    metaTitle: "What Is SOAR? Simple Guide to Security Automation",
    metaDescription:
      "SOAR meaning, made simple: security software that connects your tools and handles alerts fast. See how SOAR works, with real examples.",
    summary:
      "SOAR turns a detection into a logged response in seconds by orchestrating your existing tools with predefined playbooks. What it automates, where it breaks down in practice, and what separates a SOAR license from a SOAR program that actually cuts workload.",
    datePublished: "2026-09-10",
    dateModified: "2026-09-11",
    readTime: "11 min read",
    topics: ["SIEM & SOAR", "AI SOC Automation", "NIS2", "DORA"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "what-is-siem",
    crumb: "What Is SIEM?",
    title: "What Is SIEM? Meaning, How It Works & Examples",
    metaTitle: "What Is SIEM? Security Information and Event Management",
    metaDescription:
      "SIEM (Security Information and Event Management) collects and correlates logs to detect threats in real time. Learn how SIEM works with real examples.",
    summary:
      "SIEM collects log and event data from across your environment, correlates related events, and alerts analysts to threats in real time. How the five-step pipeline works, a worked brute-force example, the six architecture layers, MITRE ATT&CK use cases, and how SIEM compares with SOC, SOAR, XDR, and EDR.",
    datePublished: "2026-10-15",
    dateModified: "2026-10-15",
    readTime: "14 min read",
    topics: ["SIEM & SOAR", "Platform Ownership", "NIS2", "DORA"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "nca-ecc-vs-sama-csf",
    crumb: "NCA ECC vs. SAMA CSF",
    title: "NCA ECC vs SAMA CSF: Which Saudi Cybersecurity Rule Applies to You?",
    metaTitle: "NCA ECC vs SAMA CSF (2026): Which One Applies to You?",
    metaDescription:
      "NCA ECC and SAMA CSF are separate rules. When you need both, use a 3-step check to find the right one before wasting months on the wrong one.",
    summary:
      "Two regulators, two rulebooks, no shared pass. The three-step check for which rule applies, the two cases where you need both, and the mistakes that cost firms the most time.",
    datePublished: "2026-09-15",
    readTime: "10 min read",
    topics: ["NCA ECC", "SAMA CSF", "SIEM & SOAR", "MSSP & White-Label"],
    cluster: "NCA ECC & SAMA CSF Compliance",
  },
  {
    slug: "on-premise-ai-soc-automation-vs-cloud-security-copilot",
    crumb: "On-Premise AI SOC vs. Cloud Copilot",
    title:
      "On-Premise AI SOC Automation: Why Keeping AI In-House Beats a Cloud Security Copilot",
    metaTitle: "On-Premise AI SOC Automation vs. Cloud Security Copilot",
    metaDescription:
      "On-premise AI SOC automation keeps a private LLM inside your perimeter for full data sovereignty. See how it beats a cloud security copilot.",
    summary:
      "A cloud copilot sends your logs, alerts and weak spots to someone else's servers. A private LLM keeps them inside your perimeter. The hidden risks, the three deployment setups, a six-step build plan, and a decision checklist.",
    datePublished: "2026-09-16",
    readTime: "13 min read",
    topics: ["AI SOC Automation", "SIEM & SOAR", "NIS2", "DORA", "GDPR"],
    cluster: "AI-Powered SOC Automation",
  },
  {
    slug: "soc-analyst-tiers-tier-1-2-3",
    crumb: "SOC Analyst Tiers",
    title:
      "SOC Tiers Explained, Tier 1 Vs Tier 2 Vs Tier 3 (L1, L2, L3) Analysts",
    metaTitle: "SOC Tiers Explained: Tier 1, 2, 3 Analysts (L1, L2, L3)",
    metaDescription:
      "What Tier 1, Tier 2 and Tier 3 (L1, L2, L3) SOC analysts do. A simple guide to every SOC tier, how they are different, and how AI is changing",
    summary:
      "SOC tiers are the three hierarchical levels a Security Operations Center uses to split analyst work by task complexity, experience and responsibility. Tier 1 (L1) triages alerts, Tier 2 (L2) investigates and responds to escalated incidents, and Tier 3 (L3) leads threat hunting, malware analysis and detection engineering.",
    datePublished: "2026-09-18",
    // Content replaced in full on this date: the byline reads "Updated on".
    dateModified: "2026-12-14",
    readTime: "12 min read",
    topics: ["AI SOC Automation", "SIEM & SOAR"],
    cluster: "AI-Powered SOC Automation",
  },
  {
    slug: "ai-soc-analyst-vs-tier-1-analyst",
    crumb: "AI SOC Analyst vs. Tier-1 Analyst",
    title:
      "AI SOC Analyst Vs. Traditional Tier-1 Analyst: What Actually Changes",
    metaTitle: "AI SOC Analyst vs. Tier-1 Analyst: What Actually Changes",
    metaDescription:
      "AI SOC analyst vs Tier-1 analyst: what changes, what stays human, and where the automation ceiling sits. Real numbers, not vendor hype.",
    summary:
      "AI handles about 70-80% of first-pass triage. A Tier-1 human still owns the unclear cases, the business-risk calls, and the accountability. Where the split actually falls, and where the L1 automation ceiling sits.",
    datePublished: "2026-09-21",
    readTime: "9 min read",
    topics: ["AI SOC Automation", "SIEM & SOAR"],
    cluster: "AI-Powered SOC Automation",
  },
  {
    slug: "ai-soc-automation-guide",
    crumb: "AI SOC Automation Guide",
    section: "resources",
    title:
      "AI SOC Automation: The Complete Guide To Automating Security Operations (Without Losing Control)",
    metaTitle: "AI SOC Automation in 2026: A Guide for Security Teams",
    metaDescription:
      "Learn how AI SOC automation works in 2026, what to automate first, what still needs a human, and how to evaluate platforms without vendor hype.",
    summary:
      "What AI SOC automation automates well, what still needs a human, and a reversibility test for deciding which is which. The five-stage workflow, Tier 1 and Tier 2 automation, platform evaluation criteria, governance, and a phased rollout.",
    datePublished: "2026-09-23",
    readTime: "17 min read",
    topics: ["AI SOC Automation", "SIEM & SOAR"],
    cluster: "AI-Powered SOC Automation",
  },
  {
    slug: "soc-analyst-burnout",
    crumb: "SOC Analyst Burnout",
    title: "SOC Analyst Burnout: Why Tier-1 Teams Quit and How to Fix It",
    metaTitle: "Tier-1 Alert Fatigue: Why SOC Analysts Burn Out",
    metaDescription:
      "SOC analyst burnout and Tier-1 alert fatigue are pushing teams to quit. Here's what causes it, how it hurts detection, and what fixes it.",
    summary:
      "Tier-1 burnout comes from how the job is built, not from headcount: alerts with no context, tool sprawl, speed-over-accuracy metrics, and no growth path. The warning signs, what it does to MTTD and MTTR, and the structural fixes that keep analysts.",
    datePublished: "2026-09-28",
    readTime: "13 min read",
    topics: ["AI SOC Automation", "SIEM & SOAR", "MSSP & White-Label"],
    cluster: "AI-Powered SOC Automation",
  },
  {
    slug: "what-is-ai-soc",
    crumb: "What Is an AI SOC?",
    title: "What Is an AI SOC? Agentic AI, Architecture & Compliance Guide",
    metaTitle: "What Is an AI SOC? Agentic AI & Compliance Guide",
    metaDescription:
      "Learn what an AI SOC is: agentic AI vs. GenAI, autonomy levels, SOAR vs. AI SOC, the 5-layer architecture, and compliance for NIS2, DORA, and GDPR.",
    summary:
      "What an AI SOC is and how it differs from AI bolted onto a tool: agentic AI vs. GenAI, autonomy levels per action type, SOAR vs. AI SOC, the five-layer architecture, the maturity model, and the audit trail regulators expect.",
    datePublished: "2026-09-30",
    readTime: "14 min read",
    topics: ["AI SOC Automation", "SIEM & SOAR", "NIS2", "DORA"],
    cluster: "AI-Powered SOC Automation",
  },
  {
    slug: "mssp-infrastructure-optimization",
    crumb: "MSSP Infrastructure Optimization",
    title: "How MSSPs Cut Infrastructure Costs Without Losing Detection",
    metaTitle: "MSSP Infrastructure Optimization: How to Cut Cost per Client",
    metaDescription:
      "MSSP infrastructure optimization lowers cost per client. Learn the 4 pillars, a 6-step playbook, and the metrics that protect margin as you grow.",
    summary:
      "How managed security providers cut SIEM costs, automate Tier 1 triage, and grow margin with every client they add.",
    datePublished: "2026-10-06",
    dateModified: "2026-10-23",
    readTime: "11 min read",
    topics: ["MSSP & White-Label", "SIEM & SOAR", "AI SOC Automation"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "open-source-siem",
    crumb: "Open Source SIEM",
    title: "Open Source SIEM: The Best Free SIEM Tools and Systems Compared",
    metaTitle: "Open Source SIEM: 7 Best Free SIEM Tools (2026 Guide)",
    metaDescription:
      "Compare the best open source SIEM tools, including Wazuh, Security Onion, and OpenSearch. See licenses, real costs, and how to choose.",
    summary:
      "The seven free and open source SIEM tools worth a look, from Wazuh and Security Onion to OpenSearch Security Analytics. Licenses, what they really cost to run, and when a free SIEM stops being enough.",
    datePublished: "2026-10-12",
    dateModified: "2026-10-12",
    readTime: "27 min read",
    topics: ["SIEM & SOAR", "Platform Ownership", "MSSP & White-Label"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "what-is-an-mssp",
    crumb: "What Is an MSSP?",
    title:
      "What Is An MSSP In Cybersecurity? A Guide To Managed Security Service Providers",
    metaTitle: "What Is An MSSP? Managed Security Service Provider",
    metaDescription:
      "An MSSP is a managed security service provider that watches your systems 24/7 from a SOC. Learn what MSSPs do, what they cost and how to choose one.",
    summary:
      "An MSSP is an outsourced security team that monitors and protects your systems 24/7 from a shared SOC. What MSSPs do, how they compare with an MSP, a SOC, and an MDR provider, 2026 US pricing, compliance by industry, and how to choose one.",
    datePublished: "2026-10-19",
    dateModified: "2026-12-21",
    readTime: "9 min read",
    topics: ["MSSP & White-Label", "SIEM & SOAR", "Platform Ownership"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "mssp-pricing",
    crumb: "MSSP Pricing",
    title: "MSSP Pricing In 2027 And What Managed Security Services Cost",
    metaTitle: "MSSP Pricing 2027: Cost Per User, Models & Calculator",
    metaDescription:
      "Compare 2027 MSSP pricing by company size, service level and model. See costs from $25 to $200 per user, hidden fees and a free calculator.",
    summary:
      "MSSP pricing runs about $25 to $200 per user a month in the US. Cost by company size, six service levels, the pricing models, real vendor rates with a worked example, hidden fees to check before you sign, and a free MSSP pricing calculator.",
    datePublished: "2026-10-21",
    // Content replaced in full on this date: the byline reads "Updated on".
    dateModified: "2026-12-24",
    readTime: "10 min read",
    topics: ["MSSP & White-Label", "Platform Ownership"],
    cluster: "Custom SIEM & SOAR Development",
  },  {
    slug: "mdr-vs-mssp",
    crumb: "MDR vs MSSP",
    title: "MDR vs MSSP: Core Technical Differences Explained",
    metaTitle: "MDR vs MSSP: Key Differences, Costs & Which You Need",
    metaDescription:
      "MDR stops threats; an MSSP alerts you. Compare MDR vs MSSP on response, cost ($20–$30 per user), pros and cons, and which fits your business.",
    summary:
      "MDR stops threats; an MSSP alerts you. Compare MDR vs MSSP on response, cost ($20–$30 per user), pros and cons, and which fits your business.",
    datePublished: "2026-10-26",
    dateModified: "2026-10-26",
    readTime: "11 min read",
    topics: ["MSSP & White-Label", "SIEM & SOAR"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "msp-vs-mssp",
    crumb: "MSP vs MSSP",
    title: "MSP Vs MSSP: What Is The Difference And Which Do You Need?",
    metaTitle: "MSP vs MSSP: The Actual Key Differences",
    metaDescription:
      "MSP vs MSSP made simple. One keeps your IT running and the other stops attackers 24/7. Learn what each really does and when you need both.",
    summary:
      "MSP vs MSSP made simple. One keeps your IT running and the other stops attackers 24/7. Learn what each really does and when you need both.",
    datePublished: "2026-10-28",
    dateModified: "2026-10-28",
    readTime: "17 min read",
    topics: ["MSSP & White-Label", "SIEM & SOAR"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "mssp-vs-soc",
    crumb: "MSSP vs SOC",
    title: "MSSP Vs SOC: Key Differences, Costs And How To Choose (2026)",
    metaTitle: "MSSP vs SOC: Key Differences & Right Choice (2026)",
    metaDescription:
      "What is MSSP vs SOC? An MSSP is a provider, a SOC is the team that watches your systems. See cost, control, 24/7 coverage and how to choose.",
    summary:
      "What is MSSP vs SOC? An MSSP is a provider, a SOC is the team that watches your systems. See cost, control, 24/7 coverage and how to choose.",
    datePublished: "2026-11-05",
    dateModified: "2026-11-05",
    readTime: "14 min read",
    topics: ["MSSP & White-Label", "SIEM & SOAR"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "mssp-vs-soar",
    crumb: "MSSP vs SOAR",
    title: "MSSP Vs SOAR: What Is The Difference And Which Do You Need?",
    metaTitle: "MSSP vs SOAR: Which Fits Your Security Team?",
    metaDescription:
      "MSSP vs SOAR compared on cost, 24/7 coverage, limits and how MSSPs use SOAR, so you pick the right security model for your business.",
    summary:
      "MSSP vs SOAR compared on cost, 24/7 coverage, limits and how MSSPs use SOAR, so you pick the right security model for your business.",
    datePublished: "2026-11-12",
    dateModified: "2026-11-12",
    readTime: "10 min read",
    topics: ["MSSP & White-Label", "SIEM & SOAR"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "self-hosted-siem-system",
    crumb: "Self-Hosted SIEM",
    title: "How To Build A Self-Hosted SIEM: Tools, Requirements And Setup",
    metaTitle: "How to Build a Self-Hosted SIEM System",
    metaDescription:
      "Self-hosted SIEM guide for beginners. Build one on Linux with Wazuh, deploy agents, add syslog, FIM and rules, then test it with simulated attacks.",
    summary:
      "Self-hosted SIEM guide for beginners. Build one on Linux with Wazuh, deploy agents, add syslog, FIM and rules, then test it with simulated attacks.",
    datePublished: "2026-11-16",
    dateModified: "2026-11-16",
    readTime: "10 min read",
    topics: ["SIEM & SOAR", "Platform Ownership"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "soc-as-a-service",
    crumb: "SOC As A Service",
    title: "What Is SOC As A Service (SOCaaS) And How Does It Work?",
    metaTitle: "What Is SOC As A Service (SOCaaS)? How It Works",
    metaDescription:
      "SOC as a service gives you 24/7 threat monitoring, detection and incident response from an outside security team. Learn how it works, what it covers, its benefits and its trade-offs.",
    summary:
      "SOC as a service gives you 24/7 threat monitoring, detection and incident response from an outside security team. Learn how it works, what it covers, its benefits and its trade-offs.",
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    readTime: "10 min read",
    topics: ["SIEM & SOAR", "MSSP & White-Label"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "what-is-a-soc",
    crumb: "What Is A SOC?",
    title: "What Is A SOC? Security Operations Center Meaning And How It Works",
    metaTitle: "What Is A SOC? SOC Meaning In Cyber Security Explained",
    metaDescription:
      "SOC meaning in cyber security, explained by engineers. Follow one alert through a security operations center and see how attacks get stopped.",
    summary:
      "SOC meaning in cyber security, explained by engineers. Follow one alert through a security operations center and see how attacks get stopped.",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    readTime: "11 min read",
    topics: ["SIEM & SOAR", "MSSP & White-Label"],
    cluster: "Custom SIEM & SOAR Development",
  },
  {
    slug: "soc-as-a-service-for-mssp",
    crumb: "SOC As A Service For MSSP",
    title: "SOC As A Service For MSSP Explained, From Delivery Models To Real Costs",
    metaTitle: "SOC As A Service For MSSP Without Rising Platform Costs",
    metaDescription:
      "Every new client raises your SOC platform bill. See how SOC as a service for MSSP pricing grows and the signs it’s time to own your platform.",
    summary:
      "Every new client raises your SOC platform bill. See how SOC as a service for MSSP pricing grows and the signs it’s time to own your platform.",
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
    readTime: "11 min read",
    topics: ["MSSP & White-Label", "SIEM & SOAR", "Platform Ownership"],
    cluster: "Custom SIEM & SOAR Development",
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

/** Site path of a post: /blog/<slug>, or /resources/<slug> for a resources guide. */
export const postPath = (post: Pick<BlogPost, "slug" | "section">) =>
  `/${post.section ?? "blog"}/${post.slug}`;

/**
 * A post's last breadcrumb: its `crumb`, falling back to the slug with the
 * hyphens as spaces. The crumb is CSS-uppercased where it renders.
 *
 * Used by both the visible trail and the BreadcrumbList JSON-LD, which have
 * to carry the same string or Google treats the structured data as not
 * matching the page.
 */
export const breadcrumbLabel = (slug: string) =>
  postBySlug(slug)?.crumb ?? slug.replace(/-/g, " ");

/* ---------------------------------------------------------------------------
 * Internal link registry
 *
 * The content docs reference sibling articles across the cluster, several of
 * which aren't written yet. Resolving them through this map means an
 * unpublished target renders as plain text instead of a link to a 404 — which
 * would leak crawl budget and hand Google a broken internal link.
 *
 * Publishing a target is one line: add its path here.
 * ------------------------------------------------------------------------- */

export const INTERNAL_LINKS: Record<string, string | null> = {
  /**
   * Live service pages. Only map an anchor here when it genuinely refers to
   * the service page — "…development services", "…partner services". An anchor
   * that says "guide" means a content article, and pointing it at a service
   * page sends the reader somewhere they weren't promised.
   */
  "ai-soc-automation-services": "/services/ai-powered-soc-automation",
  "custom-siem-services": "/services/custom-siem-development",
  "custom-soar-services": "/services/custom-soar-development",
  "mssp-engineering-partner": "/services/mssp-engineering-partner",
  "nca-ecc-sama-csf-compliance": "/services/nca-ecc-sama-csf-compliance",
  "nis2-dora-compliance-automation": "/services/nis2-dora-compliance-automation",

  /** Published articles. */
  "siem-cost-licensing": "/blog/siem-cost-licensing-vs-custom-built",
  "open-source-vs-custom-siem": "/blog/open-source-vs-custom-built-siem",
  "siem-migration-guide": "/blog/siem-migration-guide-zero-downtime",
  "multi-tenant-siem-architecture":
    "/blog/multi-tenant-siem-architecture-mssps",
  "nis2-dora-compliance-guide": "/blog/siem-nis2-dora-compliance",
  "soar-playbooks-guide": "/blog/soar-playbooks-explained",
  "what-is-siem": "/blog/what-is-siem",
  "what-is-soar": "/blog/what-is-soar",
  "nca-ecc-vs-sama-csf": "/blog/nca-ecc-vs-sama-csf",
  "on-premise-ai-soc-automation":
    "/blog/on-premise-ai-soc-automation-vs-cloud-security-copilot",
  "soc-analyst-tiers": "/blog/soc-analyst-tiers-tier-1-2-3",
  "ai-soc-analyst-vs-tier-1-analyst": "/blog/ai-soc-analyst-vs-tier-1-analyst",
  "ai-soc-automation-guide": "/resources/ai-soc-automation-guide",
  "soc-analyst-burnout": "/blog/soc-analyst-burnout",
  "what-is-ai-soc": "/blog/what-is-ai-soc",
  "mssp-infrastructure-optimization": "/blog/mssp-infrastructure-optimization",
  "open-source-siem": "/blog/open-source-siem",
  "what-is-an-mssp": "/blog/what-is-an-mssp",
  "mssp-pricing": "/blog/mssp-pricing",
  "mdr-vs-mssp": "/blog/mdr-vs-mssp",
  "msp-vs-mssp": "/blog/msp-vs-mssp",
  "mssp-vs-soc": "/blog/mssp-vs-soc",
  "mssp-vs-soar": "/blog/mssp-vs-soar",
  "self-hosted-siem-system": "/blog/self-hosted-siem-system",
  "soc-as-a-service": "/blog/soc-as-a-service",
  "what-is-a-soc": "/blog/what-is-a-soc",
  "soc-as-a-service-for-mssp": "/blog/soc-as-a-service-for-mssp",

  /**
   * Home page. The AI-vs-Tier-1 doc points "custom SOC platform" at the site
   * root rather than at a service page, so it gets its own key instead of
   * being folded into one of the /services entries above.
   */
  "custom-soc-platform": "/",

  /** Published case studies. */
  "siem-rent-to-owned-case-study": "/case-studies/siem-rent-to-owned-platform",
  "owned-threat-intel-case-study":
    "/case-studies/owned-threat-intelligence-pipeline",
  "mssp-engineering-pod-case-study": "/case-studies/mssp-engineering-capacity-pod",
  "case-studies": "/case-studies",
};

export const resolveLink = (key: string): string | null =>
  INTERNAL_LINKS[key] ?? null;
