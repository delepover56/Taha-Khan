# PORTFOLIO – PROJECT CONTEXT & DESIGN SYSTEM

## PROJECT OVERVIEW

This project is a **personal developer portfolio** built with modern React and Vite. It showcases my skills, experience, and projects through a visually immersive, dark interface lit by one violet light with smooth interactions and responsive layouts.

The portfolio is designed as a **Single Page Application** with routed sections such as About, Projects, Resume, and Contact. The focus is on clean UI, strong visual identity, and modern front-end best practices rather than backend complexity.

This is my **first major React.js project**, marking my transition from static HTML/CSS and WordPress into component-driven, modern JavaScript development.

---

## DESIGN LANGUAGE & VISUAL IDENTITY

### Core Aesthetic
- Dark mode only
- Glass surfaces on a deep navy page
- One strong violet light as the main visual idea: it sits behind the hero and follows the pointer
- Projects get the most visual attention

### Colors
Defined once as Tailwind `@theme` tokens in `src/index.css`. Components use the tokens, never loose hex values.

| Token | Value | Use |
|---|---|---|
| `page` | `#080D17` | Page background |
| `surface` | `#151E31` | Raised surfaces |
| `line` | `#25334A` | Borders |
| `muted` | `#A8B3C5` | Secondary text |
| `ink` | `#F3F5F8` | Main text |
| `white` | `#FFFFFF` | Large display text |
| `violet` | `#6755E8` | Fills and glows, not small text |
| `cyan` | `#28CDE5` | Focus, highlights, links |
| `danger` | `#FF9D96` | Form errors |

### Typography
Self-hosted WOFF2 files:
- Headings: Merienda (variable, 400 to 800)
- Body text: Poppins (400, 500, 600)

### Motion
- `src/lib/spotlight.js` runs the one shared spotlight. It writes CSS variables, so moving the pointer never re-renders React. Add the `spot` class to make an element react to it.
- Motion handles components, dialogs, filters, and page changes. GSAP ScrollTrigger only runs the homepage project showcase. Never use both on one element.
- Easing: `--ease-settle` for most things, `--ease-drawer` for the menu and closing dialogs.
- Reduced motion turns off the spotlight, custom cursor, and scroll showcase. Content is readable even if an animation never runs.

---

## TECH STACK

### Core
- **React 19**
- **Motion v12**
- **Vite**
- **React Router v7**
- **Tailwind CSS v4**

### UI & Animation
- **Motion** (components, dialogs, page changes)
- **GSAP ScrollTrigger** (homepage project showcase)
- Custom hover and transition effects via Tailwind + CSS

### Forms & Utilities
- **React Hook Form**
- **EmailJS** (contact form email handling)

### Tooling
- ESLint
- TypeScript (dependency-ready)
- Babel React Compiler

---

## APPLICATION ARCHITECTURE

- Single Page Application (SPA)
- Route-based rendering using `<Outlet />`
- Layout-driven structure:
  - Global background and shared spotlight
  - Header and floating mobile menu
  - Personal info sidebar
  - Routed content area
  - Footer
- Component-first architecture
- Alias-based imports (`@/components/...`)

---

## MAIN SECTIONS

### About
- Personal introduction
- Skill focus and learning journey
- Service-style cards:
  - Web apps (React, Node.js)
  - Online stores (Shopify, WooCommerce)
  - Business websites (WordPress, front-end)
  - Speed and search (performance, technical SEO)

### Projects
- Portfolio overview
- Filters with gliding cards
- Project details in a dialog that opens from the card

### Resume
- Experience and education timelines
- Certifications with details in a dialog
- Skills grouped by area
- Diploma coursework is listed separately from skills used in real work

### Contact
- Hire-focused messaging
- Fully validated contact form
- Email delivery via EmailJS
- Real-time success and error feedback

---

## STYLING RULES

- Tailwind CSS for **all layout and styling**
- No inline styles
- No external CSS frameworks
- Custom CSS limited to:
  - Fonts
  - Scrollbars
  - Special hover effects
  - Non-standard shapes and animations

---

## COMPONENT GUIDELINES

- Functional React components only
- Clean, readable JSX
- Reusable UI components
- Mobile-first responsive design
- Minimal comments, only where logic needs clarity

---

## PROJECT GOALS

- Demonstrate modern React fundamentals
- Showcase strong UI/UX sensibility
- Build confidence with component-based architecture
- Serve as a foundation for future Next.js migration
- Present skills professionally to recruiters and clients

---

## FUTURE IMPROVEMENTS

- Dynamic project data source
- Optional dark/light theme toggle
- Accessibility improvements
- Performance optimizations
- Planned migration path to Next.js
