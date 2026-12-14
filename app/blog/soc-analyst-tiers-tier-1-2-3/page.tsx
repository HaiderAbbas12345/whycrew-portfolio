import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleShell, type TocEntry } from "@/components/blog/article-shell";
import {
  Bullets,
  DataTable,
  Figure,
  H2,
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
import { articlePageLd, authorLd } from "@/lib/authors";

const post = postBySlug("soc-analyst-tiers-tier-1-2-3")!;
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
  { id: "soc-meaning", label: "What Is A SOC Tier?" },
  { id: "tier-1", label: "SOC Tier 1 (L1), The Triage Specialist" },
  { id: "tier-2", label: "SOC Tier 2 (L2), The Incident Responder" },
  { id: "tier-3", label: "SOC Tier 3 (L3), The Threat Hunter And Detection Engineer" },
  { id: "compare", label: "Tier 1 Vs Tier 2 Vs Tier 3 Compared" },
  { id: "how-an-alert-moves-through-the-tiers", label: "How An Alert Moves Through The Tiers" },
  { id: "what-each-tier-pays-in-the-us", label: "What Each Tier Pays In The US" },
  { id: "soc-staffing-and-tiering-models", label: "SOC Staffing And Tiering Models" },
  { id: "where-ai-fits", label: "What SOC Automation Does At Each Tier" },
  { id: "moving-from-tier-1-to-tier-3", label: "Moving From Tier 1 To Tier 3" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const FAQS: FaqItem[] = [
  {
    q: "What Are The 3 Tiers Of A SOC?",
    a: "Tier 1 triages incoming alerts, Tier 2 investigates and contains confirmed incidents, and Tier 3 hunts for threats, leads major incidents and writes the detection rules. Some SOCs add a Tier 4 for the SOC manager.",
  },
  {
    q: "Are SOC Levels And SOC Tiers The Same?",
    a: "Yes. L1, L2 and L3 (Level 1, Level 2 and Level 3) are another name for Tier 1, Tier 2 and Tier 3, and job postings use both.",
  },
  {
    q: "How Does AI Change Tier 1, Tier 2 And Tier 3 Roles?",
    a: "Tier 1 moves from sorting raw alerts to checking the AI's verdicts. Tier 2 spends less time on correlation and more on decisions and containment. Tier 3 gets more time for hunting and detection engineering as routine searches run on their own.",
  },
  {
    q: "Can A Small Security Team Run A SOC Without Tier 1 Analysts?",
    a: "Yes, if first-pass triage is automated and the detections are tuned, so Tier 2 analysts can work the queue directly. Without tuning, the noise lands on senior analysts and burns them out. Many small teams also use an MDR provider or MSSP for after-hours coverage.",
  },
  {
    q: "Is Tier 1 Or Tier 3 Better?",
    a: "Neither. They're different jobs at different career stages. Tier 1 is where most SOC careers start, and Tier 3 comes after several years of incident work.",
  },
  {
    q: "Will AI Replace SOC Analysts?",
    a: "AI takes the first pass on enrichment and scoring, so fewer people are needed for raw triage. Containment and detection work stays with humans because it needs judgment and accountability, for example deciding whether to isolate a server that runs payroll in the middle of a pay cycle.",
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
    about: [{ "@type": "Thing", name: "SOC tiers" }],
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

      {/*
        No closing CTA card: the article places its own three CTA cards in
        the body, so the page doesn't end on a fourth, invented one.
      */}
      <ArticleShell post={post} toc={TOC}>
        <P>
          SOC tiers are the three hierarchical levels a Security Operations
          Center uses to split analyst work by task complexity, experience and
          responsibility. Tier 1 (L1) triages alerts, Tier 2 (L2) investigates
          and responds to escalated incidents, and Tier 3 (L3) leads threat
          hunting, malware analysis and detection engineering. SOC tiers are
          also called SOC levels, so L1, L2 and L3 mean the same three tiers.
        </P>
        <P>
          Small SOCs often combine roles, for example merging Tier 2 and Tier
          3, and SOCs that automate first-pass triage can often run with fewer
          Tier 1 analysts. The three-tier model is still the standard way most
          teams organize the work.
        </P>

        <H2 id="soc-meaning">What Is A SOC Tier?</H2>
        <P>
          A SOC tier is one level in a Security Operations Center&apos;s
          analyst structure. Each tier owns a defined set of tasks, and an
          alert or incident moves up to the next tier when it needs more skill,
          more time or more authority than the current one has.
        </P>
        <P>
          These are the abbreviations you&apos;ll see in SOC job titles and
          org charts.
        </P>
        <Bullets
          items={[
            <>
              <Strong>SOC</Strong> means Security Operations Center, the team
              that monitors an organization&apos;s systems around the clock
              and responds to threats
            </>,
            <>
              <Strong>Tier 1, Tier 2, Tier 3</Strong> are the three levels of
              analysts, from entry level to senior
            </>,
            <>
              <Strong>L1, L2, L3</Strong> are short for Level 1, Level 2 and
              Level 3, another name for the same three tiers (an &quot;L2
              analyst&quot; is a Tier 2 analyst)
            </>,
            <>
              <Strong>Tier 4</Strong> is an optional fourth level, most often
              the SOC manager who handles hiring, training, strategy and
              command of major incidents (a few SOCs use it for dedicated
              engineering roles instead)
            </>,
          ]}
        />
        <div id="tier-structure" className="scroll-mt-28">
          <DataTable
            head={["Tier", "Also called", "Main job", "Typical experience", "US base pay"]}
            rows={[
              ["Tier 1", "L1, triage specialist", "Sort alerts, close noise, escalate", "0 to 2 years", "about $55K to $75K"],
              ["Tier 2", "L2, incident responder, deep-dive investigator", "Investigate, scope, contain, recover", "2 to 4 years", "about $80K to $110K"],
              ["Tier 3", "L3, threat hunter, detection engineer, expert", "Hunt, lead major incidents, engineer detections", "4+ years", "about $110K to $145K"],
            ]}
          />
        </div>
        <P>
          SOC tiers aren&apos;t related to SOC 1 or SOC 2 reports. There, SOC
          stands for System and Organization Controls, and the reports are
          audits of a company&apos;s controls. Same three letters, different
          meaning.
        </P>
        <Figure
          src="/blog/soc-analyst-tiers-tier-1-2-3/soc-analyst-tier-pyramid.webp"
          alt="SOC tiers pyramid: Tier 1 alert triage, Tier 2 incident response, Tier 3 threat hunting and forensics, from entry to senior level"
          width={800}
          height={452}
        />

        <H2 id="tier-1">SOC Tier 1 (L1), The Triage Specialist</H2>
        <P>
          A Tier 1 SOC analyst is the first person to review every security
          alert. Tier 1 is the front door of the SOC, responsible for
          frontline monitoring and first validation of every alert. Alerts
          from the{" "}
          <A href="/blog/what-is-siem">
            SIEM (Security Information and Event Management)
          </A>
          , EDR (Endpoint Detection and Response), identity, email and cloud
          security tools land in the Tier 1 queue, and the L1 analyst decides
          whether each one needs a deeper look. In SOCs with automation, known
          benign alerts are often enriched or closed automatically before a
          person sees them, and high-confidence critical alerts such as
          confirmed ransomware can go straight to Tier 2.
        </P>
        <P>For each alert, a Tier 1 analyst does the following.</P>
        <Bullets
          items={[
            "Checks the context, such as the user, host, IP address, file hash and any past activity",
            "Follows the playbook for that alert type",
            "Closes false positives with a short note",
            "Opens a ticket and escalates real threats to Tier 2 with the evidence attached",
          ]}
        />
        <P>
          Between alerts, Tier 1 in smaller SOCs often runs scheduled
          vulnerability scans and routine reports. Larger SOCs usually hand
          that work to a dedicated vulnerability management team.
        </P>
        <P>
          Industry estimates from 2026 put false positives at about 46% of SOC
          alerts, and suggest about 42% of alerts are never investigated at
          all. Analyst surveys point the same way, with a large majority
          saying most of the alerts they see aren&apos;t worth their time.
        </P>
        <P>
          That noise has two sources. True false positives happen when a
          rule&apos;s logic is wrong. Benign true positives happen when the
          rule works but the activity is legitimate, such as an approved admin
          task or a scheduled scan. Either way, the hard part is volume. An
          analyst has to stay sharp through dozens of harmless alerts to catch
          the one that matters. That repetition is a big driver of{" "}
          <A href="/blog/soc-analyst-burnout">SOC analyst burnout</A> at this
          tier.
        </P>
        <P>
          <Strong>Common certifications</Strong> include CompTIA Security+,
          EC-Council Certified SOC Analyst (CSA) and Blue Team Level 1 (BTL1).
        </P>
        <P>
          <Strong>Skills and tools</Strong> include working comfortably in the
          SIEM and EDR consoles, reading logs from identity, email and cloud
          tools, and following SOAR playbooks step by step. US base pay is
          about $55,000 to $75,000, and the usual next step is Tier 2 after 12
          to 24 months.
        </P>

        <CtaCard
          title="Cut Tier 1 Alert Noise Before It Burns Out Your Team"
          body="WhyCrew builds AI SOC automation that enriches, scores and closes routine alerts inside your own infrastructure, so your analysts spend their shifts on the alerts that matter."
        >
          <Button href="/services/ai-powered-soc-automation">See AI SOC Automation</Button>
        </CtaCard>

        <H2 id="tier-2">SOC Tier 2 (L2), The Incident Responder</H2>
        <P>
          A Tier 2 SOC analyst is the deep-dive investigator who decides
          whether an escalated alert is a real incident. An L2 analyst takes
          the alerts Tier 1 escalates and answers two questions. Is this a
          real incident, and how far has it spread?
        </P>
        <P>A Tier 2 analyst does the following.</P>
        <Bullets
          items={[
            "Correlates logs across sources such as VPN, EDR, identity and email to build a timeline",
            "Confirms the incident and scopes it by identifying the affected users, hosts and data",
            "Checks threat intelligence on the indicators involved (IPs, domains, file hashes) to see whether they match a known attacker or campaign",
            "Contains it by isolating machines or disabling accounts",
            "Coordinates recovery with IT",
            <>
              Handles alerts that no playbook covers, and flags noisy rules and
              gaps in the{" "}
              <A href="/blog/soar-playbooks-explained">SOAR playbooks</A>{" "}
              (Security Orchestration, Automation and Response) so they get
              fixed
            </>,
          ]}
        />
        <P>
          Anything complex or widespread goes to Tier 3, especially when the
          evidence points to a skilled attacker who has been inside for a
          while.
        </P>
        <P>
          <Strong>Common certifications</Strong> include GIAC Certified
          Incident Handler (GCIH) for incident handling and response, GIAC
          Certified Intrusion Analyst (GCIA) for network traffic and intrusion
          analysis, and CompTIA Cybersecurity Analyst (CySA+), which is aimed
          at analysts with about four years of hands-on experience and often
          marks the move from Tier 1 to Tier 2. GIAC certifications usually
          come with SANS training that costs several thousand dollars, so most
          analysts earn them through an employer&apos;s training budget.
        </P>
        <P>
          <Strong>Skills and tools</Strong> include writing SIEM search
          queries across many log sources, running containment actions in EDR
          and identity tools, working with threat intelligence platforms and
          reading network traffic. US base pay is about $80,000 to $110,000,
          and the next step is Tier 3 or a dedicated incident response role
          after two to three years.
        </P>

        <H2 id="tier-3">SOC Tier 3 (L3), The Threat Hunter And Detection Engineer</H2>
        <P>
          A Tier 3 SOC analyst is the senior technical authority in the SOC,
          made up of specialists and subject-matter experts. L3 analysts
          don&apos;t wait for alerts. They search for attackers who got past
          existing detections.
        </P>
        <P>A Tier 3 analyst does the following.</P>
        <Bullets
          items={[
            "Hunts threats proactively across historical logs and endpoints",
            "Leads major incidents such as ransomware and data breaches, and reconstructs multi-stage intrusions",
            "Performs malware analysis, reverse engineering and digital forensics",
            "Writes and tunes the detection rules Tier 1 works from",
            "Builds playbooks and automates repetitive work in the lower tiers",
            "Mentors Tier 1 and Tier 2 analysts",
          ]}
        />
        <P>
          Detection engineering is the part with the widest impact. One
          well-tuned rule written at Tier 3 can remove a whole category of
          false positives from the Tier 1 queue. In larger SOCs it&apos;s
          becoming a separate role.
        </P>
        <P>
          <Strong>Common certifications</Strong> include GIAC Certified
          Forensic Analyst (GCFA) for forensics and threat hunting, and GIAC
          Reverse Engineering Malware (GREM) for malware analysis.
        </P>
        <P>
          <Strong>Skills and tools</Strong> include writing and testing
          detection rules, scripting (most often in Python), memory and disk
          forensics, malware analysis in a sandbox, and hunting across months
          of historical data. US base pay is about $110,000 to $145,000, and
          the next step is a specialist lead, detection engineering or SOC
          management role.
        </P>

        <H2 id="compare">Tier 1 Vs Tier 2 Vs Tier 3 Compared</H2>
        <P>
          The three tiers differ most in what triggers their work and how much
          authority they have to act on it.
        </P>
        {/* The first header cell is blank, exactly as in the article. */}
        <DataTable
          head={["", "Tier 1 (L1)", "Tier 2 (L2)", "Tier 3 (L3)"]}
          rows={[
            ["Work starts with", "A new alert in the queue", "An escalation from Tier 1", "A hunt hypothesis or a major incident"],
            ["Authority to act", "Close or escalate", "Isolate hosts, disable accounts, start recovery", "Lead the response and change detections"],
            ["Investigation depth", "Minutes per alert, one alert at a time", "Hours per incident, across many log sources", "Days or weeks, across months of data"],
            ["Main tools", "SIEM queue, EDR console, playbooks", "SIEM search, EDR, identity tools, threat intel", "Forensics tools, sandboxes, detection rule code"],
            ["Typical experience", "0 to 2 years", "2 to 4 years", "4+ years"],
          ]}
        />
        <P>
          The handoff between Tier 1 and Tier 2 is the line most people ask
          about. Tier 1 decides whether an alert is real, using the playbook
          and the context around it. Tier 2 decides what to do about it, which
          means scoping the incident and taking containment actions that
          affect users and systems.
        </P>

        <H2 id="how-an-alert-moves-through-the-tiers">How An Alert Moves Through The Tiers</H2>
        <Figure
          src="/blog/soc-analyst-tiers-tier-1-2-3/soc-alert-escalation-flow.webp"
          alt="SOC alert escalation flow: SIEM alert to Tier 1 triage, Tier 2 investigation and containment, then Tier 3 threat hunting and response"
          width={800}
          height={368}
        />
        <P>
          Take an &quot;impossible travel&quot; alert, where one account signs
          in from Chicago and, 12 minutes later, from Bucharest.
        </P>
        <Numbered
          items={[
            "Tier 1 checks the identity provider's sign-in logs. Did the second login come through the corporate VPN, did it pass MFA, and from which device and app? It came from an unknown IP in a new browser session, so L1 escalates with both sign-ins, the IPs, the timestamps and the device details.",
            "Tier 2 finds a new mailbox forwarding rule created minutes after the second login, which confirms the compromise. Because an attacker holding a stolen session token can survive a password reset, L2 resets the password and also revokes all sessions and refresh tokens, then removes any MFA method the attacker registered. Next, L2 checks for new OAuth app consents, mailbox delegations and hidden inbox rules that move or delete messages. Finally, L2 reviews which incoming emails were forwarded out while the rule was active, who received mail sent from the account, and whether the same IP or device shows up in other accounts' sign-ins.",
            "Tier 3 steps in when the evidence points to a wider campaign, for example phishing sent from the compromised mailbox to other staff, suspicious app consents across the tenant, or signs of movement into other systems. Afterward, L3 adds a detection for \"forwarding rule created soon after a risky sign-in\" so the next case is caught earlier.",
          ]}
        />

        <H2 id="what-each-tier-pays-in-the-us">What Each Tier Pays In The US</H2>
        <P>
          US base pay in 2026 is about $55,000 to $75,000 for Tier 1, $80,000
          to $110,000 for Tier 2, and $110,000 to $145,000 for Tier 3. These
          are SOC-specific market ranges. The national median for all
          information security analysts is higher ($129,180 in May 2025)
          because that category also covers more senior security roles beyond
          shift-based SOC work.
        </P>
        <P>
          High-cost metros such as San Jose, San Francisco and Seattle pay
          more, roughly $65,000 to $90,000 for Tier 1, $90,000 to $125,000 for
          Tier 2, and $125,000 to $165,000 for Tier 3. In the Washington area,
          an active TS/SCI clearance adds about $15,000 to $30,000 to a SOC
          offer on top of the regular local rate.
        </P>

        <H2 id="soc-staffing-and-tiering-models">SOC Staffing And Tiering Models</H2>
        <P>SOC tiers form a pyramid.</P>
        <Bullets
          items={[
            "About one Tier 2 analyst for every three to five Tier 1 analysts, with one to four the most common starting point",
            "About one Tier 3 analyst for every three to four Tier 2 analysts in SOCs with an active hunting program",
          ]}
        />
        <P>
          Those ratios describe larger SOCs. A full in-house pyramid at those
          ratios (one Tier 3, three to four Tier 2, twelve to twenty Tier 1)
          runs to roughly 16 to 25 analysts.
        </P>
        <P>
          Round-the-clock coverage is where the numbers climb. A seat staffed
          24/7 covers 168 hours a week, which is 4.2 full-time analysts on
          paper. Once holidays, sick leave and training are covered, most
          organizations budget about five full-time people per seat, and a
          real 24/7 SOC needs at least eight to ten analysts in total.
        </P>
        <P>
          In a SOC of eight to ten people, that usually means five or six Tier
          1 analysts sharing one seat staffed around the clock, plus two to
          four Tier 2 analysts working day shifts with on-call cover. Many
          smaller SOCs skip an in-house Tier 3 and cover it through a retainer
          with an incident response firm or an MDR provider, often alongside
          an <A href="/blog/what-is-an-mssp">MSSP</A> for monitoring.
        </P>

        <CtaCard
          title="Running A SOC For Clients? Own The Platform Behind It"
          body="We help MSSPs build their own multi-tenant SIEM and SOC platform for a one-time project fee, then hand over full ownership. No subscriptions and no vendor lock-in as your client list grows."
        >
          <Button href="/services/mssp-engineering-partner">Talk To An MSSP Engineer</Button>
        </CtaCard>

        <H2 id="where-ai-fits">What SOC Automation Does At Each Tier</H2>
        <P>
          Automation takes over the repetitive parts of every tier, but the
          decisions stay with people. This is how the work splits in a SOC
          with AI triage and SOAR in place.
        </P>
        <DataTable
          head={["Tier", "Work automation takes over", "Work that stays human"]}
          rows={[
            ["Tier 1", "Enriching alerts with user, host and threat intel context, removing duplicates, scoring, and closing known benign alerts", "Checking the AI's verdicts on edge cases, escalating, and flagging rules that keep misfiring"],
            ["Tier 2", "Correlating logs across sources, building a draft timeline, pulling related alerts and past incidents, preparing containment actions for approval, and drafting the incident summary", "Confirming the incident and its scope, approving containment that affects users or systems, coordinating recovery, and handling cases no playbook covers"],
            ["Tier 3", "Running scheduled hunts, searching past data for newly reported indicators, testing detection rules against history, and producing reports", "Forming hunt ideas, leading major incidents, malware analysis and forensics, and writing new detections"],
          ]}
        />
        <P>
          Tier 2 automation is where the most time comes back. Correlation and
          timeline building take the longest part of an investigation, and a
          well-built SOAR setup does both before the analyst opens the case.
          Containment should stay one click away rather than fully automatic,
          because isolating the wrong server or locking an executive out
          mid-deal costs more than a few minutes of waiting for approval.
        </P>
        <P>
          The model itself is changing shape. Industry estimates suggest
          roughly 30% of organizations already use alternatives such as
          pod-based teams, where a small group owns its systems end to end.
          The &quot;tierless SOC&quot; goes further. An{" "}
          <A href="/blog/what-is-ai-soc">AI SOC</A> does the first-pass
          triage, and analysts are organized by specialty (detection
          engineering, threat hunting, incident response) instead of
          seniority.
        </P>
        <P>
          Tier 1 changes the most. With{" "}
          <A href="/services/ai-powered-soc-automation">AI SOC automation</A>{" "}
          handling enrichment and scoring, L1 analysts review the AI&apos;s
          decisions on edge cases instead of sorting raw alerts. The practical
          gap between an AI SOC analyst and a Tier 1 analyst comes down to who
          makes the first call on an alert and who checks it.
        </P>
        <P>
          <Strong>Our view</Strong> is to flatten the tiers only after the
          detections are tuned. In a SOC with a noisy SIEM, removing Tier 1
          just moves the noise to your most expensive analysts.
        </P>

        <CtaCard
          title="Planning To Flatten Your SOC Tiers?"
          body="Talk to a WhyCrew engineer about your SIEM and detection setup first. We build custom SIEM platforms that you own outright."
        >
          <Button href="/contact">Talk To An Engineer</Button>
        </CtaCard>

        <H2 id="moving-from-tier-1-to-tier-3">Moving From Tier 1 To Tier 3</H2>
        <P>
          Most analysts spend 12 to 24 months in Tier 1 and two to three years
          in Tier 2, so they reach Tier 3 after three to five years in the
          field. Job postings for Tier 3 roles usually ask for four or more
          years, which is the figure in the table above. After Tier 2, the
          path splits into threat hunting, forensics, detection engineering or
          SOC leadership.
        </P>

        <H2 id="faq">Frequently Asked Questions</H2>
        <div className="mt-6">
          <FaqAccordion faqs={FAQS} columns={1} />
        </div>
      </ArticleShell>
    </>
  );
}
