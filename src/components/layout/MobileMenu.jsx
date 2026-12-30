import { memo, useEffect, useRef, useState } from "react";
import { NavLink } from "react-router";
import { MENU_ITEMS, preloadPage } from "@/components/layout/menuItems";
import sideInfoBox from "@/data/sideInfoBox.json";
import { cx } from "@/lib/cx";

// Phones and tablets: a bubble at the bottom of the screen that grows into the menu.
const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    panelRef.current?.querySelector("a")?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    const handleFocus = ({ target }) => {
      if (!panelRef.current?.contains(target) && target !== buttonRef.current) setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", handleFocus);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("focusin", handleFocus);
    };
  }, [isOpen]);

  return (
    <div className="mobile-menu lg:hidden" data-open={isOpen ? "" : undefined}>
      <div aria-hidden="true" className="mobile-menu__shade" onClick={() => setIsOpen(false)} />

      <div className="mobile-menu__dock">
        <nav
          ref={panelRef}
          id="mobile-menu-panel"
          aria-label="Mobile navigation"
          className="mobile-menu__panel"
        >
          <ul>
            {MENU_ITEMS.map(({ to, label }, index) => (
              <li key={to} style={{ "--i": index }}>
                <NavLink
                  to={to}
                  onClick={() => setIsOpen(false)}
                  onPointerDown={() => preloadPage(to)}
                  className={({ isActive }) =>
                    cx(
                      "flex min-h-14 items-center rounded-control px-4 font-display text-xl font-bold",
                      isActive ? "bg-violet text-white" : "text-ink active:bg-line"
                    )
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            href={sideInfoBox.profile.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-quiet mt-2 w-full"
          >
            {sideInfoBox.profile.resumeLabel}
          </a>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-menu-panel"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
          className="mobile-menu__bubble"
        >
          <span aria-hidden="true" className="mobile-menu__bars">
            <span />
            <span />
          </span>
          <span aria-hidden="true">{isOpen ? "Close" : "Menu"}</span>
        </button>
      </div>
    </div>
  );
};

export default memo(MobileMenu);
