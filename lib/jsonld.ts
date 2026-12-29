import { ADDRESS, SITE, SERVICES } from "./site";

export interface Faq {
  q: string;
  a: string;
}

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: {
    "@type": "ImageObject",
    url: `${SITE.url}/WhyCrew.jpeg`,
    width: 800,
    height: 800,
  },
  image: `${SITE.url}/WhyCrew.jpeg`,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.locality,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.postalCode,
    addressCountry: ADDRESS.country,
  },
  slogan: "Stop renting. Start owning.",
  // Entity disambiguation — carried over from the previous site's schema.
  // Add each new company profile (Clutch, Crunchbase, G2, YouTube, X) here
  // as it goes live.
  sameAs: [
    "https://www.linkedin.com/company/whycrew",
    "https://ca.pinterest.com/whycrew/",
  ],
  knowsAbout: [
    "SIEM development",
    "SOAR automation",
    "AI SOC automation",
    "MSSP platform engineering",
    "NIS2 compliance",
    "DORA compliance",
    "GDPR data residency",
  ],
  areaServed: [
    { "@type": "Place", name: "Europe" },
    { "@type": "Place", name: "North America" },
    { "@type": "Place", name: "Middle East" },
    { "@type": "Place", name: "Asia-Pacific" },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      telephone: SITE.phone,
      availableLanguage: ["English"],
    },
    {
      "@type": "ContactPoint",
      contactType: "emergency",
      email: SITE.incidentEmail,
      availableLanguage: ["English"],
    },
    {
      "@type": "ContactPoint",
      contactType: "press",
      email: SITE.pressEmail,
      availableLanguage: ["English"],
    },
    {
      "@type": "ContactPoint",
      contactType: "privacy",
      email: SITE.legalEmail,
      availableLanguage: ["English"],
    },
  ],
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  publisher: { "@id": `${SITE.url}/#organization` },
});

export const serviceListLd = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "WhyCrew engineering services",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.name,
    url: `${SITE.url}${s.href}`,
  })),
});

/** The @id of the Service node on a service page. */
export const serviceLdId = (path: string) => `${SITE.url}${path}#service`;

export const serviceLd = (opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  // Case studies point at this with `about`, tying each result to the
  // service that delivered it.
  "@id": serviceLdId(opts.path),
  name: opts.name,
  description: opts.description,
  serviceType: opts.serviceType,
  url: `${SITE.url}${opts.path}`,
  provider: { "@id": `${SITE.url}/#organization` },
  areaServed: ["Europe", "North America", "Middle East", "Asia-Pacific"],
  audience: {
    "@type": "BusinessAudience",
    audienceType:
      "MSSPs, VARs, financial services, healthcare, and critical infrastructure operators",
  },
});

export const faqLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbLd = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: `${SITE.url}${t.path}`,
  })),
});
