import { memo } from "react";
import { NavLink } from "react-router";
import * as m from "motion/react-m";
import { MENU_ITEMS, preloadPage } from "@/components/layout/menuItems";
import { cx } from "@/lib/cx";

const PILL_TRANSITION = { type: "spring", stiffness: 420, damping: 36 };

const Header = () => (
  <header className="glass-bar sticky top-3 z-100 hidden items-center justify-between rounded-[18px] py-2 pl-3 pr-2 lg:flex">
    <NavLink to="/" className="neon-logo flex min-h-11 items-center gap-3 rounded-control pr-3">
      <img src="/Images/logo.svg?v=3" alt="" width="192" height="192" className="size-9" />
      <span className="neon-text font-display text-xl font-bold text-white">Taha Khan</span>
    </NavLink>

    <nav aria-label="Primary navigation">
      <ul className="flex items-center gap-1">
        {MENU_ITEMS.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              onPointerEnter={() => preloadPage(to)}
              onFocus={() => preloadPage(to)}
              className={({ isActive }) =>
                cx(
                  "raised-link relative isolate flex min-h-11 items-center rounded-control px-5 text-[0.9375rem] font-medium",
                  isActive ? "text-white" : "text-muted"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <m.span
                      layoutId="nav-pill"
                      transition={PILL_TRANSITION}
                      className="raised-pill"
                    />
                  ) : null}
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default memo(Header);
