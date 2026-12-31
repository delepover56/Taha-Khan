export const SITE = {
  name: "Taha Khan Portfolio",
  shortName: "Taha Khan",
  personName: "M. Taha Khan",
  fullName: "Muhammad Taha Khan",
  role: "Front-End Developer",
  origin: "https://taha-khan.vercel.app",
  language: "en",
  locale: "en_US",
  themeColor: "#080d17",
  dateModified: "2026-12-30",
  defaultImage: "/Images/preview.png?v=4",
  defaultImageWidth: 1200,
  defaultImageHeight: 630,
  defaultImageAlt: "Taha Khan, front-end developer. React, WordPress, WooCommerce, Shopify",
  email: "mailto:Taha82426980@gmail.com",
  emailAddress: "Taha82426980@gmail.com",
  phone: "+923192924947",
  location: "Karachi, Pakistan",
  addressCountry: "PK",
  socialLinks: [
    "https://github.com/delepover56",
    "https://www.linkedin.com/in/taha-khan03/",
    "https://www.instagram.com/m.e_t.a.h.a/",
  ],
  skills: [
    "React",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "WordPress",
    "WooCommerce",
    "Shopify",
    "Liquid",
    "Technical SEO",
    "Performance Optimization",
    "Accessibility",
    "Responsive Web Design",
  ],
};

export const PAGE_METADATA = {
  "/": {
    key: "home",
    path: "/",
    title: "Taha Khan | Front-End Developer, React, Shopify & WordPress",
    description:
      "M. Taha Khan is a front-end developer in Karachi building Shopify stores, WordPress websites, and React apps, with a focus on speed and technical SEO.",
    breadcrumbName: "Home",
    schemaType: "ProfilePage",
    intent: "Personal profile and front-end development services overview",
    priority: "1.0",
  },
  "/resume": {
    key: "resume",
    path: "/resume",
    title: "Resume | Taha Khan, Front-End Developer",
    description:
      "Taha Khan's resume: Shopify and WordPress work at Nexa Commerce and RAWD Tech Solutions, a software engineering diploma, and freeCodeCamp certifications.",
    breadcrumbName: "Resume",
    schemaType: "WebPage",
    intent: "Resume, skills, education, and professional experience",
    priority: "0.8",
  },
  "/portfolio": {
    key: "portfolio",
    path: "/portfolio",
    title: "Portfolio Projects | Taha Khan Front-End Developer",
    description:
      "Projects by Taha Khan: a full-stack React task manager, a live Shopify store, WordPress business websites, and hand-coded storefronts.",
    breadcrumbName: "Portfolio",
    schemaType: "CollectionPage",
    intent: "Selected web development projects and case work",
    priority: "0.9",
  },
  "/contact": {
    key: "contact",
    path: "/contact",
    title: "Contact Taha Khan | Front-End Developer",
    description:
      "Contact Taha Khan about Shopify stores, WordPress and WooCommerce websites, React apps, technical SEO, front-end roles, and freelance work.",
    breadcrumbName: "Contact",
    schemaType: "ContactPage",
    intent: "Direct contact for front-end development work",
    priority: "0.7",
  },
  "/404": {
    key: "notFound",
    path: "/404",
    title: "Page Not Found | Taha Khan Portfolio",
    description:
      "The requested page could not be found. Return to Taha Khan's portfolio to view front-end development work, resume, and contact information.",
    breadcrumbName: "Page Not Found",
    schemaType: "WebPage",
    robots: "noindex, follow",
    intent: "Helpful error page for unavailable URLs",
  },
};

export const INDEXABLE_ROUTES = ["/", "/resume", "/portfolio", "/contact"];

export const REDIRECT_ROUTES = {
  "/about": "/",
  "/projects": "/portfolio",
};

const stripTrailingSlash = (path) =>
  path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;

export const normalizePath = (path = "/") => {
  const cleanPath = stripTrailingSlash(path.split("?")[0].split("#")[0] || "/");
  return cleanPath || "/";
};

export const absoluteUrl = (path = "/") => {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE.origin}${path.startsWith("/") ? path : `/${path}`}`;
};

export const getPageMetadata = (path = "/") => {
  const normalizedPath = normalizePath(path);
  const canonicalPath = REDIRECT_ROUTES[normalizedPath] ?? normalizedPath;
  return PAGE_METADATA[canonicalPath] ?? PAGE_METADATA["/404"];
};

export const getRobotsContent = (page) =>
  page.robots ?? "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";

export const getSocialImage = () => absoluteUrl(SITE.defaultImage);
