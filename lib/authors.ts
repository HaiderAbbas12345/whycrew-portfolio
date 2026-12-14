import { POSTS, postPath } from "./blog";
import { CASE_STUDIES } from "./case-studies";
import { SITE } from "./site";

/**
 * Author registry. Each author gets a page at /author/<slug>, and every
 * article's byline links there.
 *
 * Posts and case studies name their author by slug (`author` in lib/blog.ts
 * and lib/case-studies.ts); leaving it out means DEFAULT_AUTHOR. To add an
 * author: add an entry here, then set `author: "<slug>"` on their posts.
 *
 * Every article is also reviewed by DEFAULT_REVIEWER, shown in the byline
 * and on the WRITTEN BY card; `reviewed: false` on an article turns it off.
 */

export interface Author {
  slug: string;
  name: string;
  /** Person for a named individual, Organization for the team byline. */
  kind: "Person" | "Organization";
  role: string;
  /** schema.org jobTitle, for a Person. */
  jobTitle?: string;
  /**
   * Photo under public/. A real photo only: until one is supplied the
   * avatar renders the author's initials instead of a stand-in image.
   */
  avatar?: string;
  linkedin: string;
  /** One string per paragraph. */
  bio: string[];
  /** Meta description of the author page. */
  metaDescription: string;
  /**
   * Whether the author page lists the author's articles. Off for a
   * reviewer: articles stay listed only on the WhyCrew Engineers page.
   */
  listsArticles: boolean;
}

export const AUTHORS: Author[] = [
  {
    slug: "whycrew-engineers",
    name: "WhyCrew Engineers",
    kind: "Organization",
    role: "SIEM, SOAR & AI SOC Engineering Team",
    avatar: "/WhyCrew.jpeg",
    linkedin: "https://www.linkedin.com/company/whycrew",
    bio: [
      "WhyCrew is an engineering firm that builds custom SIEM, SOAR, and AI-powered SOC platforms, then hands full ownership over to the client instead of renting it back as a subscription. The team works with MSSPs and regulated operators across Europe, Saudi Arabia, and North America, building in compliance for NIS2, DORA, and NCA ECC/SAMA CSF from day one, with deployments typically live in 12 weeks.",
    ],
    metaDescription:
      "Articles, guides and case studies by WhyCrew Engineers, the SIEM, SOAR & AI SOC Engineering Team at WhyCrew.",
    listsArticles: true,
  },
  {
    slug: "yasir-abbas",
    name: "Yasir Abbas",
    kind: "Person",
    role: "Founder of WhyCrew",
    jobTitle: "Founder",
    // Real photo still to come: set to e.g. "/authors/yasir-abbas.jpg" once
    // it is in public/authors/.
    avatar: undefined,
    linkedin: "https://www.linkedin.com/in/yasirabbasai",
    bio: [
      "Yasir Abbas is the founder of WhyCrew, a cybersecurity and AI engineering firm based in Whitby, Ontario. WhyCrew builds owned SIEM, SOAR and AI SOC platforms for MSSPs and data-sensitive organizations across Europe, the Middle East and the United States.",
      "Before WhyCrew, Yasir spent nearly five years in hands-on security work. As a malware researcher, he analyzed malware, wrote Snort rules to detect malicious traffic and helped maintain an automated malware intelligence feed that produced around 60,000 indicators of compromise a day. In threat intelligence research and development, he built platforms that collect, enrich and score IOCs at scale, including a whitelisting service that removes false positives. Earlier, as a security engineer, he worked on dark web monitoring and digital footprint research.",
      "At WhyCrew, he reviews every published article for technical accuracy, drawing on that background in detection, threat intelligence and security automation. He holds a bachelor’s degree in computer science from the National University of Computer and Emerging Sciences (FAST-NUCES).",
    ],
    metaDescription:
      "Yasir Abbas is the founder of WhyCrew, a cybersecurity and AI engineering firm based in Whitby, Ontario, and reviews every published article for technical accuracy.",
    listsArticles: false,
  },
];

export const DEFAULT_AUTHOR = "whycrew-engineers";

export const authorPath = (slug: string) => `/author/${slug}`;

export function authorBySlug(slug: string = DEFAULT_AUTHOR): Author {
  const a = AUTHORS.find((x) => x.slug === slug);
  if (!a) throw new Error(`Unknown author: ${slug}`);
  return a;
}

/** Every blog post, resource and case study is reviewed by this author. */
export const DEFAULT_REVIEWER = "yasir-abbas";

/**
 * The reviewer of an article, or null when its reviewed switch is off
 * (`reviewed: false` in lib/blog.ts or lib/case-studies.ts).
 */
export function reviewerOf(item: { reviewed?: boolean }): Author | null {
  return item.reviewed === false ? null : authorBySlug(DEFAULT_REVIEWER);
}

/**
 * The date the byline shows: the update date after a substantial update,
 * otherwise the publish date. lastReviewed and dateModified match it.
 */
export function visibleDate(item: {
  datePublished: string;
  dateModified?: string;
}): string {
  return item.dateModified ?? item.datePublished;
}

/** "YA" for "Yasir Abbas": the avatar's stand-in until a photo exists. */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** schema.org node for an author or reviewer, pointing at their page. */
export function authorLd(slug: string = DEFAULT_AUTHOR) {
  const a = authorBySlug(slug);
  return {
    "@type": a.kind,
    "@id": `${SITE.url}${authorPath(a.slug)}#author`,
    name: a.name,
    url: `${SITE.url}${authorPath(a.slug)}`,
    ...(a.kind === "Person" && {
      jobTitle: a.jobTitle,
      worksFor: { "@id": `${SITE.url}/#organization` },
      sameAs: [a.linkedin],
    }),
  };
}

/**
 * An Article's mainEntityOfPage. reviewedBy and lastReviewed are WebPage
 * properties in schema.org, so the reviewer goes here rather than on the
 * Article; lastReviewed is the date the byline shows.
 */
export function articlePageLd(
  path: string,
  item: { datePublished: string; dateModified?: string; reviewed?: boolean }
) {
  const r = reviewerOf(item);
  return {
    "@type": "WebPage",
    "@id": `${SITE.url}${path}`,
    ...(r && {
      reviewedBy: authorLd(r.slug),
      lastReviewed: visibleDate(item),
    }),
  };
}

export interface AuthoredItem {
  kind: "Blog" | "Guide" | "Case Study";
  title: string;
  summary: string;
  path: string;
  datePublished: string;
  readTime: string;
  topic: string;
}

/** Everything an author wrote — posts, guides and case studies — newest first. */
export function itemsByAuthor(slug: string): AuthoredItem[] {
  const posts = POSTS.filter((p) => (p.author ?? DEFAULT_AUTHOR) === slug).map(
    (p): AuthoredItem => ({
      kind: p.section === "resources" ? "Guide" : "Blog",
      title: p.title,
      summary: p.summary,
      path: postPath(p),
      datePublished: p.datePublished,
      readTime: p.readTime,
      topic: p.topics[0] ?? p.cluster,
    })
  );
  const studies = CASE_STUDIES.filter(
    (c) => (c.author ?? DEFAULT_AUTHOR) === slug
  ).map(
    (c): AuthoredItem => ({
      kind: "Case Study",
      title: c.title,
      summary: c.summary,
      path: `/case-studies/${c.slug}`,
      datePublished: c.datePublished,
      readTime: c.readTime,
      topic: c.topics[0] ?? "Case Study",
    })
  );
  return [...posts, ...studies].sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished)
  );
}

/** Dates of everything an author reviewed, for the sitemap. */
export function reviewedDates(slug: string): string[] {
  if (slug !== DEFAULT_REVIEWER) return [];
  return [...POSTS, ...CASE_STUDIES]
    .filter((x) => reviewerOf(x))
    .map((x) => visibleDate(x));
}
