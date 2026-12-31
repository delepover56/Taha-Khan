# Taha Khan Portfolio

A modern developer portfolio built with React, Vite, Tailwind CSS, Motion, GSAP, and EmailJS.

The site is dark only, with glass surfaces, a violet and cyan palette, and one light that follows the pointer. It presents profile information, featured work, resume details, and a secured contact form across a responsive two-column layout.

## Live Site

Production: [https://taha-khan.vercel.app/](https://taha-khan.vercel.app/)

## Features

- Responsive portfolio layout with preserved desktop sidebar identity
- Home page with a lit hero, a tech strip, and a scroll showcase for featured projects (a swipe row on phones)
- Portfolio page with animated filters and project details that open from the card you clicked
- Resume page with experience, certifications, education, skills, current learning, and resume download
- Contact page with a validated, spam-protected EmailJS form
- One shared spotlight that lights the card under the mouse or finger and the edges of cards near it
- Floating mobile menu
- Real app preloader that waits for route, font, image, and icon readiness without fake timeouts
- Static display content extracted into `src/data`
- Reduced-motion-aware animations and accessible focus states

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4
- Motion (components, dialogs, page changes)
- GSAP ScrollTrigger (homepage project showcase only)
- React Router
- React Hook Form
- EmailJS

## Project Structure

```txt
src/
  assets/               Local icons
  components/           Shared parts, grouped by page or feature
  components/dialog/    The dialog used by projects and certificates
  components/resume/    Resume sections and the certificate viewer (zoom and magnifier)
  components/home/      Hero, tech strip, and featured project showcase
  components/layout/    Header, sidebar, mobile menu, footer, page transition
  components/spotlight/ Mounts the shared spotlight
  context/              App loading/data context
  data/                 Static portfolio content
  lib/                  Spotlight engine, project helpers, email sending, hooks
  pages/                Route pages: About, Resume, Portfolio, Contact, 404
  index.css             Colour, type, and spacing tokens, plus shared classes
scripts/
  prerender-site.mjs    Writes page HTML, metadata, sitemap, robots.txt, and llms.txt after a build
  indexnow.mjs          Tells Bing and other IndexNow search engines about updated pages
```

## Routes

```txt
/           About / Home
/resume     Resume
/portfolio  Projects (/projects redirects here)
/contact    Contact
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your EmailJS values:

```bash
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

The contact page also supports runtime config fallback through `/emailjs-config.json` when configured for deployment.

### Development

```bash
npm run dev
```

### Lint

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

### Preview Build

```bash
npm run preview
```

## Contact Form Security

The contact form includes safeguards around the EmailJS submission flow:

- React Hook Form validation
- Required field checks
- Email validation
- Honeypot field
- Minimum fill-time guard
- Cooldown protection
- Trim-before-send behavior
- Max length limits
- Basic injection-pattern blocking
- Unavailable fallback state
- Success and error messaging

## Content Editing

Most static display content lives in `src/data`:

- `aboutData.json`
- `resumeData.json`
- `projectsData.json`
- `contactData.json`
- `sideInfoBox.json`
- `tools.json`

Each project image needs two smaller copies beside it, ending in `-480.webp` and `-960.webp`.

Keep these files as plain JSON only. JSX, functions, icons, handlers, and validation logic should stay in React components.

## Deployment

This project is configured for Vercel deployment. Build output is generated with:

```bash
npm run build
```

## Search and AI Visibility

- Page titles, descriptions, and dates live in `src/seo/siteMetadata.js`. Change `dateModified` when the content changes.
- `src/seo/structuredData.js` builds the JSON-LD and `src/seo/llmsText.js` builds `llms.txt`. Both read the JSON files in `src/data`, so they stay in step with the site.
- After a deployment is live, run `npm run indexnow` to tell Bing, Yandex, and other IndexNow search engines about the pages. Google does not use IndexNow; use Search Console for Google.

## License

This portfolio is a personal project for M. Taha Khan.
