import { useEffect } from "react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useAppLoader } from "@/context/loaderContext";

const AppPreloader = () => {
  const { isPreloaderVisible } = useAppLoader();
  const isCalm = useReducedMotion();

  // The hero's entrance waits for this, so it is not spent behind the preloader.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-booted", !isPreloaderVisible);
  }, [isPreloaderVisible]);

  return (
    <AnimatePresence>
      {isPreloaderVisible ? (
        <m.div
          key="app-preloader"
          exit={{ opacity: 0 }}
          transition={{ duration: isCalm ? 0 : 0.26 }}
          role="status"
          className="fixed inset-0 z-[400] grid place-items-center bg-page"
        >
          <div
            aria-hidden="true"
            className="absolute size-[34rem] max-w-full rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-violet)_52%,transparent),transparent)]"
          />
          <div className="relative flex flex-col items-center">
            <img src="/Images/logo.svg?v=3" alt="" width="192" height="192" className="size-16" />
            <p className="mt-4 font-display text-2xl font-bold text-ink">Taha Khan</p>
            <span
              aria-hidden="true"
              className="mt-5 h-0.5 w-32 overflow-hidden rounded-full bg-line"
            >
              <span className="block h-full w-2/5 rounded-full bg-cyan animate-[load-sweep_1.1s_ease-in-out_infinite]" />
            </span>
            <span className="sr-only">Loading portfolio</span>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
};

export default AppPreloader;
