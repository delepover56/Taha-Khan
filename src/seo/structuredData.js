import {
  PAGE_METADATA,
  SITE,
  absoluteUrl,
} from "./siteMetadata.js";
import { getProjectLinks } from "../lib/projects.js";

// Build only: scripts/prerender-site.mjs writes this into each page's HTML.

const PERSON = { "@id": `${SITE.origin}/#person` };
const WEBSITE = { "@id": `${SITE.origin}/#website` };
const DATE_CREATED = "2025-12-23";

const isoDate = (date) => `${date}T00:00:00+05:00`;

const buildCredential = ({ title, place, link, category }) => ({
  "@type": "EducationalOccupationalCredential",
  name: title,
  credentialCategory: category,
  recognizedBy: { "@type": "Organization", name: place },
  url: link,
});

const buildPerson = ({ certifications }) => ({
  "@type": "Person",
  ...PERSON,
  name: SITE.fullName,
  alternateName: [SITE.shortName, SITE.personName],
  givenName: "Muhammad Taha",
  familyName: "Khan",
  url: `${SITE.origin}/`,
  image: {
    "@type": "ImageObject",
    url: absoluteUrl("/Images/myAvatar.webp"),
    width: 512,
    height: 512,
  },
  jobTitle: SITE.role,
  description: PAGE_METADATA["/"].description,
  email: SITE.emailAddress,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: SITE.addressCountry,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "professional inquiries",
    url: absoluteUrl("/contact"),
    email: SITE.emailAddress,
    telephone: SITE.phone,
    areaServed: "Worldwide",
    availableLanguage: ["English", "Urdu"],
  },
  sameAs: SITE.socialLinks,
  worksFor: {
    "@type": "Organization",
    name: "Nexa Commerce",
    alternateName: "GRQ Holdings",
  },
  alumniOf: { "@type": "EducationalOrganization", name: "Aptech Learning Pakistan" },
  hasCredential: certifications.items.filter((item) => item.category).map(buildCredential),
  hasOccupation: {
    "@type": "Occupation",
    name: SITE.role,
    occupationLocation: { "@type": "City", name: "Karachi" },
    skills: SITE.skills.join(", "),
  },
  knowsAbout: SITE.skills,
  knowsLanguage: ["English", "Urdu"],
});

const WEBSITE_ENTITY = {
  "@type": "WebSite",
  ...WEBSITE,
  url: `${SITE.origin}/`,
  name: SITE.name,
  // Backup names in order of preference; Google asks for the bare domain last.
  alternateName: [SITE.shortName, SITE.personName, new URL(SITE.origin).hostname],
  inLanguage: SITE.language,
  description: PAGE_METADATA["/"].description,
  publisher: PERSON,
};

const buildProject = (project) => ({
  "@type": "CreativeWork",
  name: project.name,
  description: project.description,
  image: {
    "@type": "ImageObject",
    url: absoluteUrl(project.image),
    width: project.imageWidth,
    height: project.imageHeight,
    caption: project.alt,
  },
  url: project.link || undefined,
  sameAs: getProjectLinks(project.github),
  genre: project.category,
  keywords: project.stack.join(", "),
  creator: PERSON,
});

const buildProjectList = (canonical, projects) => ({
  "@type": "ItemList",
  "@id": `${canonical}#projects`,
  name: "Web development projects by Taha Khan",
  numberOfItems: projects.length,
  itemListElement: projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: buildProject(project),
  })),
});

const buildFaq = (canonical, { items }) => ({
  "@type": "FAQPage",
  "@id": `${canonical}#faq`,
  isPartOf: { "@id": `${canonical}#webpage` },
  mainEntity: items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

const buildBreadcrumb = (page, canonical) => ({
  "@type": "BreadcrumbList",
  "@id": `${canonical}#breadcrumb`,
  itemListElement: [PAGE_METADATA["/"], page].map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.breadcrumbName,
    item: absoluteUrl(item.path),
  })),
});

export const buildStructuredData = (page, { projectsData, resumeData, aboutData }) => {
  if (page.key === "notFound") return null;

  const canonical = absoluteUrl(page.path);
  const isHome = page.key === "home";
  const isPortfolio = page.key === "portfolio";

  const webPage = {
    "@type": page.schemaType,
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: page.title,
    description: page.description,
    inLanguage: SITE.language,
    dateCreated: isoDate(DATE_CREATED),
    dateModified: isoDate(SITE.dateModified),
    isPartOf: WEBSITE,
    about: PERSON,
    author: PERSON,
    mainEntity: isPortfolio ? { "@id": `${canonical}#projects` } : PERSON,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE.defaultImage),
      width: SITE.defaultImageWidth,
      height: SITE.defaultImageHeight,
    },
    breadcrumb: isHome ? undefined : { "@id": `${canonical}#breadcrumb` },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      webPage,
      buildPerson(resumeData),
      WEBSITE_ENTITY,
      isHome ? buildFaq(canonical, aboutData.faqSection) : buildBreadcrumb(page, canonical),
      isPortfolio ? buildProjectList(canonical, projectsData) : null,
    ].filter(Boolean),
  };
};

export const serializeStructuredData = (data) => JSON.stringify(data).replace(/</g, "\\u003c");
