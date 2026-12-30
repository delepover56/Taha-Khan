const loaders = {
  "/": () => import("@/pages/About"),
  "/resume": () => import("@/pages/Resume"),
  "/portfolio": () => import("@/pages/Portfolio"),
  "/contact": () => import("@/pages/Contact"),
};

export const MENU_ITEMS = [
  { to: "/", label: "About" },
  { to: "/resume", label: "Resume" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

// Fetch a page's code when someone is about to open it.
export const preloadPage = (to) => loaders[to]?.().catch(() => {});
