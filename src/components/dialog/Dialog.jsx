import { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, usePresence, useReducedMotion } from "motion/react";
import { useAnimate } from "motion/react-mini";
import "./dialog.css";

const OPENING = { duration: 0.44, ease: [0.2, 0.7, 0.2, 1] };
const CLOSING = { duration: 0.32, ease: [0.32, 0.72, 0, 1] };
const FULL = { transform: "translate(0px, 0px) scale(1)", clipPath: "inset(0px 0px 0px 0px round 26px)" };

// How the finished panel has to be moved, scaled and cropped to sit exactly on the clicked item.
const getPoseOn = (origin, panel) => {
  if (!origin?.isConnected) return null;

  const from = origin.getBoundingClientRect();
  const to = panel.getBoundingClientRect();
  if (from.bottom < 0 || from.top > window.innerHeight) return null;

  const scale = from.width / to.width;
  const crop = Math.max(0, to.height - from.height / scale);

  return {
    transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale})`,
    clipPath: `inset(0px 0px ${crop}px 0px round ${18 / scale}px)`,
  };
};

// Everything behind the dialog stops scrolling and cannot be reached by keyboard or screen reader.
const lockPage = () => {
  const root = document.getElementById("root");
  const page = document.documentElement;

  root.inert = true;
  page.style.overflow = "hidden";

  return () => {
    root.inert = false;
    page.style.overflow = "";
  };
};

export const DialogPanel = ({ origin, onClose, closeLabel, children, ...props }) => {
  const [isPresent, safeToRemove] = usePresence();
  const [panelRef, animate] = useAnimate();
  const shadeRef = useRef(null);
  const closeRef = useRef(null);
  const isCalm = useReducedMotion();

  useLayoutEffect(() => {
    const focused = document.activeElement;
    const trigger = focused === document.body ? origin?.querySelector("button") : focused;
    const unlockPage = lockPage();
    closeRef.current.focus({ preventScroll: true });

    return () => {
      unlockPage();
      trigger?.focus({ preventScroll: true });
    };
  }, [origin]);

  useLayoutEffect(() => {
    if (isCalm) return;

    const panel = panelRef.current;
    const pose = getPoseOn(origin, panel);

    animate(shadeRef.current, { opacity: [0, 1] }, { duration: 0.26 });
    animate(panel, { opacity: [0, 1] }, { duration: 0.14 });
    if (pose) {
      animate(
        panel,
        { transform: [pose.transform, FULL.transform], clipPath: [pose.clipPath, FULL.clipPath] },
        OPENING
      );
    }
  }, [animate, isCalm, origin, panelRef]);

  useEffect(() => {
    if (isPresent) return;
    if (isCalm) {
      safeToRemove();
      return;
    }

    const panel = panelRef.current;
    panel.getAnimations().forEach((animation) => animation.finish());
    const pose = getPoseOn(origin, panel);

    animate(shadeRef.current, { opacity: [1, 0] }, { duration: CLOSING.duration });
    if (pose) {
      animate(
        panel,
        { transform: [FULL.transform, pose.transform], clipPath: [FULL.clipPath, pose.clipPath] },
        CLOSING
      );
    }
    animate(panel, { opacity: [1, 0] }, { duration: 0.14, delay: pose ? 0.2 : 0 }).then(safeToRemove);
  }, [animate, isCalm, isPresent, origin, panelRef, safeToRemove]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="dialog">
      <div ref={shadeRef} aria-hidden="true" className="dialog__shade" onClick={onClose} />
      <section ref={panelRef} role="dialog" aria-modal="true" className="dialog__panel spot" {...props}>
        <button
          ref={closeRef}
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className="dialog__close"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
            <path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <div className="dialog__scroll">{children}</div>
      </section>
    </div>
  );
};

// Give the child a key, so it can stay on screen while it closes.
export const DialogHost = ({ children }) =>
  createPortal(<AnimatePresence>{children}</AnimatePresence>, document.body);
