import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType, useOutlet } from "react-router";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

const EASE = [0.2, 0.7, 0.2, 1];
const scrollPositions = new Map();

// 80ms out, 140ms in. The scroll position changes in between, while nothing is visible.
const PageTransition = () => {
  const outlet = useOutlet();
  const { key, pathname } = useLocation();
  const navigationType = useNavigationType();
  const isCalm = useReducedMotion();
  const outletRef = useRef(null);
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    return () => {
      scrollPositions.set(key, window.scrollY);
    };
  }, [key]);

  const placeScroll = () => {
    const top = navigationType === "POP" ? (scrollPositions.get(key) ?? 0) : 0;
    window.scrollTo({ top, behavior: "instant" });
    if (navigationType !== "POP") outletRef.current?.focus({ preventScroll: true });
  };

  // A link to the page you are already on goes back to the top.
  useLayoutEffect(() => {
    if (previousPath.current === pathname && navigationType !== "POP") {
      window.scrollTo({ top: 0, behavior: isCalm ? "instant" : "smooth" });
    }
    previousPath.current = pathname;
  }, [isCalm, key, navigationType, pathname]);

  return (
    <div ref={outletRef} id="route-outlet" tabIndex={-1} className="min-w-0 flex-1 outline-none">
      <AnimatePresence mode="wait" initial={false} onExitComplete={placeScroll}>
        <m.div
          key={pathname}
          initial={isCalm ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.14, ease: EASE } }}
          exit={{ opacity: 0, transition: { duration: isCalm ? 0 : 0.08 } }}
        >
          {outlet}
        </m.div>
      </AnimatePresence>
    </div>
  );
};

export default PageTransition;
