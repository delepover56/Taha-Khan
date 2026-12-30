import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, summary, [role="button"], [data-cursor="interactive"]';
const RING_EASE = 0.28;

const CustomCursor = () => {
  const rootRef = useRef(null);
  const isEnabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  );

  useEffect(() => {
    if (!isEnabled) return undefined;

    const root = rootRef.current;
    const [ring, dot] = root.children;
    const pointer = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let frame = 0;

    const draw = () => {
      trail.x += (pointer.x - trail.x) * RING_EASE;
      trail.y += (pointer.y - trail.y) * RING_EASE;
      // `translate`, not `transform`: the hover `scale` would multiply a transform's position.
      dot.style.translate = `${pointer.x}px ${pointer.y}px`;
      ring.style.translate = `${trail.x}px ${trail.y}px`;

      const isSettled =
        Math.abs(pointer.x - trail.x) + Math.abs(pointer.y - trail.y) < 0.2;
      frame = isSettled ? 0 : requestAnimationFrame(draw);
    };

    const handleMove = (event) => {
      if (event.pointerType !== "mouse") return;
      if (!root.hasAttribute("data-cursor-on")) {
        trail.x = event.clientX;
        trail.y = event.clientY;
        root.setAttribute("data-cursor-on", "");
      }
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      root.toggleAttribute(
        "data-cursor-over",
        Boolean(event.target.closest?.(INTERACTIVE_SELECTOR))
      );
      root.toggleAttribute(
        "data-cursor-hidden",
        Boolean(event.target.closest?.('[data-cursor="none"]'))
      );
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const handleDown = () => root.setAttribute("data-cursor-down", "");
    const handleUp = () => root.removeAttribute("data-cursor-down");
    const handleLeave = () => {
      root.removeAttribute("data-cursor-on");
      handleUp();
    };

    document.documentElement.classList.add("custom-cursor-enabled");
    document.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerdown", handleDown);
    document.addEventListener("pointerup", handleUp);
    document.addEventListener("pointercancel", handleUp);
    document.documentElement.addEventListener("pointerleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("custom-cursor-enabled");
      document.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerdown", handleDown);
      document.removeEventListener("pointerup", handleUp);
      document.removeEventListener("pointercancel", handleUp);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[500]">
      <span className="cursor-ring absolute -left-4 -top-4 size-8 rounded-full border border-white/70 bg-violet/15" />
      <span className="cursor-dot absolute -left-1 -top-1 size-2 rounded-full bg-cyan" />
    </div>
  );
};

export default CustomCursor;
