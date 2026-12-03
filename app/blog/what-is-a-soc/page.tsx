import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleShell, type TocEntry } from "@/components/blog/article-shell";
import { Bullets, DataTable, H2, H3, P, Strong } from "@/components/blog/prose";
import { Button } from "@/components/ui/button";
import { FaqAccordion, type FaqItem } from "@/components/ui/faq";
import { breadcrumbLd, faqLd } from "@/lib/jsonld";
import { breadcrumbLabel, postBySlug, postPath } from "@/lib/blog";
import { ROBOTS, SITE } from "@/lib/site";
import { ogImage, ogImageLd } from "@/lib/og";
import { authorLd } from "@/lib/authors";

const post = postBySlug("what-is-a-soc")!;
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
  { id: "soc-meaning", label: "What Is A SOC Meaning In Cyber Security?" },
  { id: "what-a-soc-does", label: "What Does A SOC Do?" },
  { id: "how-a-soc-works", label: "How A SOC Works, Step By Step" },
  { id: "who-works-in-a-soc", label: "Who Works In A SOC?" },
  { id: "soc-tools", label: "What Tools Does A SOC Use?" },
  { id: "soc-metrics", label: "How Do You Know If A SOC Is Any Good?" },
  { id: "soc-models", label: "In-House, Outsourced And Hybrid SOC Models" },
  { id: "soc-vs-noc", label: "What Is The Difference Between A SOC And A NOC?" },
  { id: "why-businesses-need-a-soc", label: "Why Do Businesses Need A SOC?" },
  { id: "soc-challenges", label: "What Are The Challenges Of Running A SOC?" },
  { id: "ai-in-the-soc", label: "Where AI Fits In A SOC" },
  { id: "how-to-build-a-soc", label: "How To Build A SOC" },
  { id: "final-thoughts", label: "Final Thoughts" },
  { id: "faq", label: "FAQs" },
];

const FAQS: FaqItem[] = [
  {
    q: "What Is The Main Purpose Of A SOC?",
    a: "The main purpose of a SOC is to find and stop cyber attacks as early as possible. It watches an organization's systems around the clock and responds to real threats before an intrusion turns into a breach.",
  },
  {
    q: "What Are The Three Pillars Of A SOC?",
    a: "The three pillars of a SOC are people, processes and technology. People are the analysts and engineers, processes are the playbooks and escalation rules they follow, and technology is the tooling they work with. A SOC that's strong in only one pillar rarely performs well.",
  },
  {
    q: "Can A Small Business Benefit From A SOC?",
    a: "Yes, though few small businesses can afford to staff one in-house. Most get SOC coverage through an MSSP or a SOC as a service provider, which spreads the cost of 24/7 analysts across many clients.",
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
    about: [{ "@type": "Thing", name: "Security operations center" }],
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
  label,
  eyebrow,
  title,
  body,
  children,
}: {
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <aside
      aria-label={label}
      className="relative mt-10 rounded-lg border border-accent/30 bg-gradient-to-br from-accent/8 via-surface/60 to-surface/60 p-6 sm:p-7"
    >
      <span aria-hidden className="absolute -top-px left-7 h-0.5 w-14 bg-accent" />
      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h3 className="mt-3 text-[1.4rem] font-semibold leading-tight tracking-tight text-bright">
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
        <div id="what-is-a-soc" className="scroll-mt-28">
          <div className="relative overflow-hidden rounded-lg border border-accent/25 bg-accent/6 p-6 sm:p-7">
            <p className="text-[15px] leading-[1.7] text-body">
              <Strong>A SOC (Security Operations Center)</Strong>{" "}
              is the team, processes and tools that watch an
              organization&apos;s systems around the clock, so attacks get
              caught and stopped before they turn into a breach. In cyber
              security, &quot;SOC&quot; almost always means this function,
              whether the analysts sit in a room full of screens or work from
              home on a laptop.
            </p>
          </div>
        </div>

        <H2 id="soc-meaning">What Is A SOC Meaning In Cyber Security?</H2>
        <P>
          In cyber security, SOC stands for security operations center, the
          function responsible for detecting and responding to attacks on an
          organization&apos;s systems and user accounts. You&apos;ll also see
          it called an ISOC (information security operations center), a CSOC,
          or simply SecOps.
        </P>
        <P>
          In engineering terms, a SOC works like a pipeline with people at the
          end of it. Telemetry flows in from every system, detection logic
          turns it into alerts, and analysts decide which alerts are attacks
          and how to respond. A dedicated room with a wall of screens is
          optional. Plenty of capable SOCs run fully remote, and some of the
          busiest are run by providers watching hundreds of client
          environments at once.
        </P>

        <H2 id="what-a-soc-does">What Does A SOC Do?</H2>
        <P>
          A SOC monitors the environment and responds to the threats that turn
          out to be real. The day-to-day work usually includes the following.
        </P>
        <Bullets
          items={[
            "Collecting logs and telemetry from every system worth protecting",
            "Triaging alerts so analysts spend time on real threats instead of false alarms",
            "Investigating suspicious activity to work out what happened and how far it spread",
            "Containing confirmed incidents, from isolating a laptop to revoking a stolen account's sessions",
            "Hunting for attackers who haven't triggered any alert yet",
            "Writing and tuning detection rules and response playbooks",
            "Keeping the evidence trail auditors and regulators ask for",
          ]}
        />
        <P>
          Detection engineering gets less attention than incident response,
          yet the quality of every alert depends on it. Environments change
          constantly. A rule written against an old log format can stop
          matching after a vendor update, and teams often find out only when
          an attack goes undetected.
        </P>

        <H2 id="how-a-soc-works">How A SOC Works, Step By Step</H2>
        <P>
          Following one alert through the process shows how the pieces fit
          together.
        </P>
        <P>
          Say a sales manager signs in to Microsoft 365 from Chicago just
          after 9 a.m. Eleven minutes later, the same account signs in from a
          hosting provider&apos;s IP address in Eastern Europe and starts
          downloading files from SharePoint.
        </P>
        <H3>Collection And Normalization</H3>
        <P>
          Both sign-in events reach the SOC&apos;s{" "}
          <A href="/blog/what-is-siem">SIEM (security information and event management platform)</A>{" "}
          along with endpoint and firewall logs. The SIEM parses each source
          into a common schema, so &quot;user&quot;, &quot;source IP&quot; and
          &quot;timestamp&quot; mean the same thing no matter which product
          produced the log.
        </P>
        <P>
          Normalization rarely gets attention, but many detection failures
          start here. If one source logs in local time and another in UTC, or
          a parser drops the IP field, the correlation in the next step never
          fires.
        </P>
        <H3>Detection And Triage</H3>
        <P>
          A correlation rule compares the two sign-ins, works out that nobody
          can travel from Chicago to Eastern Europe in eleven minutes, and
          raises an &quot;impossible travel&quot; alert. Before an analyst
          opens it, automation adds the IP&apos;s reputation, whether the
          address belongs to a VPN or hosting provider, and the user&apos;s
          usual sign-in locations and device.
        </P>
        <P>
          The Tier 1 analyst confirms the manager isn&apos;t traveling and the
          company doesn&apos;t route traffic through that range. The analyst
          escalates it as a likely account takeover, which maps to the valid
          cloud accounts technique in the MITRE ATT&amp;CK framework.
        </P>
        <H3>Investigation</H3>
        <P>
          A Tier 2 analyst pulls everything the second session did. It created
          an inbox rule forwarding mail to an outside address and downloaded
          about 400 files. The question changes from &quot;is this real?&quot;
          to &quot;what&apos;s the scope, and does the attacker still have
          access?&quot;
        </P>
        <H3>Containment And Response</H3>
        <P>
          Disabling the account isn&apos;t enough on its own. Existing session
          tokens can stay valid for some time after the account is disabled.
          The analyst revokes all active sessions, resets the password and
          removes the forwarding rule. They also check for persistence an
          attacker likes to leave behind, such as a newly registered MFA
          method or a consented OAuth app.
        </P>
        <P>
          Then the team works out which files left and whether any of them
          hold customer data, because that decides who has to be notified.
        </P>
        <H3>Review And Tuning</H3>
        <P>
          Afterward, the team asks why the attacker had the password and why
          MFA didn&apos;t stop the sign-in. The answers turn into engineering
          work, such as a new detection for suspicious forwarding rules or a
          conditional access policy that blocks sign-ins from hosting
          providers. Without this review step, the same attack can succeed
          again a month later.
        </P>
        <P>
          Response time matters more each year. Recent incident response data
          shows the fastest quarter of intrusions now reach data theft in
          about 72 minutes, down from nearly five hours a year earlier. A SOC
          that only reviews alerts the next morning will usually be
          investigating after the data is gone.
        </P>

        <CtaCard
          label="For MSSPs"
          eyebrow="For MSSPs"
          title="Run Your SOC On A Platform You Own."
          body="Every step above runs on your SIEM. WhyCrew builds MSSPs their own SIEM and SOC platform for a one-time, fixed price, then hands over the code and infrastructure, so your costs don't climb with every gigabyte of client logs."
        >
          <Button href="/contact#form">Talk to a WhyCrew engineer</Button>
          <Button href="/services/custom-siem-development" variant="ghost">
            Custom SIEM Development
          </Button>
        </CtaCard>

        <H2 id="who-works-in-a-soc">Who Works In A SOC?</H2>
        <P>
          Most SOCs organize analysts into{" "}
          <A href="/blog/soc-analyst-tiers-tier-1-2-3">Tier 1, 2 and 3 roles</A>
          . Tier 1 works the alert queue and Tier 2 investigates and contains.
          Tier 3 hunts for threats that slipped past the rules and leads the
          worst incidents.
        </P>
        <P>
          Alongside them sit detection engineers who build and tune the rules,
          plus platform engineers who keep log pipelines healthy. A SOC
          manager owns staffing and reports to the CISO. In a small team, one
          person covers several of those jobs.
        </P>
        <P>
          The people side is also where SOCs break. Night shifts and a queue
          full of false alarms wear analysts down, and{" "}
          <A href="/blog/soc-analyst-burnout">SOC analyst burnout</A>{" "}
          is one of the main reasons good teams lose good people.
        </P>

        <H2 id="soc-tools">What Tools Does A SOC Use?</H2>
        <P>
          A SOC runs on several tools that each see one slice of the
          environment. The SIEM sits in the middle and joins those slices
          together.
        </P>
        <DataTable
          head={["Tool", "What it does", "Why the SOC needs it"]}
          rows={[
            ["SIEM", "Normalizes and correlates logs from across the environment", "Detects patterns no single tool can see"],
            ["EDR / XDR", "Records what runs on endpoints, and XDR extends this to email, identity and cloud", "Shows what actually ran on a machine and lets analysts isolate it remotely"],
            ["SOAR", "Runs automated playbooks for enrichment and response", "Removes repetitive steps from the analyst's day"],
            ["Threat intelligence platform", "Feeds known malicious IPs and domains into detections", "Adds context about who an attacker is and how they operate"],
            ["Network detection / IDS", "Inspects traffic for intrusion patterns", "Catches activity on devices that can't run an agent"],
            ["Case management", "Tracks each investigation from alert to closure", "Keeps evidence and decisions in one auditable record"],
          ]}
        />
        <p className="mt-3 font-mono text-[11px] tracking-wide text-faint">
          The core tool categories in a security operations center.
        </p>
        <P>
          <A href="/blog/what-is-soar">SOAR (security orchestration, automation and response)</A>{" "}
          is the tool teams most often under-use. The gain is easy to measure.
          Enriching an alert with user and device context takes an analyst
          several minutes by hand and a playbook a few seconds.
        </P>
        <P>
          Log coverage matters more than the vendor. A SOC with a mid-range
          SIEM, complete identity and endpoint logs and well-tuned rules will
          outperform one running the market leader on default rules with half
          its log sources missing.
        </P>

        <H2 id="soc-metrics">How Do You Know If A SOC Is Any Good?</H2>
        <P>
          Judge a SOC by how quickly it finds and contains real attacks, not
          by how much activity it reports. These are the metrics worth
          tracking.
        </P>
        <Bullets
          items={[
            "MTTD (mean time to detect), the time between the first malicious event and the alert",
            "MTTR (mean time to respond), the time between the alert and containment",
            "Dwell time, or how long an attacker stayed in the environment from first access to removal",
            "False positive rate, the share of alerts that turn out to be harmless",
            "Detection coverage, meaning the attack techniques your rules have been tested against and can actually catch",
          ]}
        />
        <P>
          Check how a team defines each one before comparing numbers. Some
          SOCs start MTTD at the alert instead of the first malicious event,
          which makes it look close to zero. Some stop the MTTR clock when a
          ticket is acknowledged rather than when the threat is contained.
        </P>
        <P>
          Be careful with incident count as a headline metric. A recent survey
          of more than 400 SOC practitioners found 70% still cite it as their
          top measure, yet it mostly reflects how many rules fired. A team can
          close a thousand tickets a month and still miss a real intrusion.
        </P>
        <P>
          Breach data shows the cost of slow detection, with the average
          breach taking around 247 days to identify and contain.
        </P>

        <H2 id="soc-models">In-House, Outsourced And Hybrid SOC Models</H2>
        <P>
          Organizations either build a SOC themselves, outsource it, or split
          the work with a provider. The deciding factor is usually whether
          they can staff 24/7 coverage.
        </P>
        <P>
          24/7 staffing takes more people than most teams expect. A year has
          8,760 hours and one analyst works roughly 1,800 of them after leave
          and training, so covering a single seat around the clock takes about
          five people. At a US median salary of about $129,000 for information
          security analysts, that&apos;s roughly $646,000 a year in base pay
          for one seat, before benefits, tools or a manager.
        </P>
        <P>
          An in-house SOC gives you full control over detections and
          priorities. Outsourcing to an MSSP or through{" "}
          <A href="/blog/soc-as-a-service">SOC as a service</A>{" "}
          gets you coverage quickly, with less control over how alerts are
          handled. A hybrid, or co-managed, model usually keeps business hours
          and deep investigations in-house while a provider covers nights and
          weekends. For a closer look at the trade-offs between running your
          own SOC and using a provider, see{" "}
          <A href="/blog/mssp-vs-soc">MSSP vs SOC</A>
          .
        </P>

        <CtaCard
          label="Own your SOC platform"
          eyebrow="Stop renting the platform"
          title="Your SOC Shouldn't Cost More Every Time Logs Grow."
          body="Per-GB SIEM licensing turns every new log source into a bigger bill. WhyCrew builds MSSPs a SIEM and SOC platform they own for a one-time, fixed payment, so growth adds infrastructure cost, not license fees."
        >
          <Button href="/contact#form">Get a fixed-price estimate</Button>
          <Button href="/services/custom-siem-development" variant="ghost">
            Custom SIEM Development
          </Button>
        </CtaCard>

        <H2 id="soc-vs-noc">What Is The Difference Between A SOC And A NOC?</H2>
        <P>
          A NOC (network operations center) keeps systems available and
          performing well, while a SOC protects them from attackers. The NOC
          deals with outages and capacity, and the SOC deals with deliberate
          malicious activity.
        </P>
        <P>
          Both teams watch much of the same telemetry for different reasons. A
          sudden traffic spike could be a failing switch or the start of a
          denial-of-service attack, so the two teams need a shared escalation
          path rather than each assuming the other has it.
        </P>

        <H2 id="why-businesses-need-a-soc">Why Do Businesses Need A SOC?</H2>
        <P>
          Attacks happen around the clock, and detection speed largely decides
          the damage. The average US data breach now costs more than $10
          million.
        </P>
        <P>
          A few very large breaches pull that average up, so treat it as a
          sense of scale rather than a forecast for a 50-person company. The
          same research also found that organizations using security AI and
          automation extensively cut breach costs by about $1.9 million and
          shortened the breach lifecycle by 65 days. A working SOC is where
          that automation runs.
        </P>
        <P>
          Regulation adds a further reason. PCI DSS requires automated audit
          log review for cardholder data environments, and the HIPAA Security
          Rule requires regular review of system activity records. Someone has
          to read those logs, and the SOC is the team built to do it.
        </P>

        <H2 id="soc-challenges">What Are The Challenges Of Running A SOC?</H2>
        <P>
          In most SOCs, the biggest problems are staffing and alert volume
          rather than technology.
        </P>
        <P>
          Staffing comes first. In the same practitioner survey, skilled staff
          shortages were the leading challenge, yet only 32% said management
          prioritizes SOC hiring and retention. In practice, that gap shows up
          as thin night shifts and tired analysts.
        </P>
        <P>
          Alert volume is the second problem. Every new tool ships with its
          own default alerts, and without tuning, the queue grows faster than
          the team can work it. The fix is to manage detections the way
          engineers manage code. Keep them in version control, test them
          against known attack activity, and retire rules that never produce a
          true positive.
        </P>
        <P>
          Data cost is the third problem. Every log source adds ingestion and
          storage cost, which tempts teams to drop verbose logs such as DNS or
          cloud audit trails. Those are often exactly the logs an
          investigation needs later, so decide what to keep based on detection
          value, not volume alone.
        </P>

        <H2 id="ai-in-the-soc">Where AI Fits In A SOC</H2>
        <P>
          Most SOCs already use some form of AI, but few rely on it to run
          operations. A recent practitioner survey found 79% of SOCs use AI or
          machine learning tools, while only 36% have built them into a
          defined workflow. In most teams, analysts still use AI on an ad hoc
          basis.
        </P>
        <P>
          AI performs best on the first pass of an alert, collecting the
          context an analyst would gather by hand and drafting a verdict for a
          human to approve. That&apos;s the core idea behind an{" "}
          <A href="/blog/what-is-ai-soc">AI SOC</A>
          . Actions that can take a business system offline, like isolating a
          production server, should still need a person&apos;s sign-off.
        </P>

        <H2 id="how-to-build-a-soc">How To Build A SOC</H2>
        <P>
          Building a SOC starts with deciding how many hours a day you need
          covered, because that number drives almost every cost that follows.
          Buying tools first and working out staffing later is the most common
          expensive mistake.
        </P>
        <P>
          Next, list what you need to protect and which regulations apply.
          Onboard log sources in order of detection value, starting with
          identity, then endpoints, email and cloud audit logs, and network
          data last. Check that every source parses correctly and uses synced
          time before you write a single rule.
        </P>
        <P>
          Then build detections for the attacks you&apos;re most likely to
          face, with a response playbook for each. Test them by simulating the
          attack in a controlled way and confirming the alert fires. Only then
          hire or contract the analysts to work the queue.
        </P>

        <H2 id="final-thoughts">Final Thoughts</H2>
        <P>
          A SOC gives an organization continuous monitoring and a team ready
          to respond when an attack happens. Whether it&apos;s built in-house,
          outsourced or co-managed, its value depends on how quickly it acts
          on real alerts and whether each incident leads to better detections.
        </P>
        <P>
          If you&apos;re assessing a SOC, start by asking for its MTTR on
          recent real incidents and how that clock is measured.
        </P>

        <CtaCard
          label="Build your SOC platform"
          eyebrow="For MSSPs"
          title="Own The SIEM And SOC Platform Your Service Runs On."
          body="WhyCrew designs and builds custom SIEM and SOC platforms for MSSPs, then hands over full ownership of the code, infrastructure and documentation. You pay once, at a fixed price."
        >
          <Button href="/contact#form">Book a scoping call</Button>
          <Button href="/services/custom-siem-development" variant="ghost">
            Custom SIEM Development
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
