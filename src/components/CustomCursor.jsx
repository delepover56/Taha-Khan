import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, summary, [role="button"], [data-cursor="interactive"], .swiper';

const CustomCursor = () => {
  const shouldReduceMotion = useReducedMotion();
  const [supportsCustomCursor, setSupportsCustomCursor] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const glowX = useSpring(pointerX, { stiffness: 420, damping: 32, mass: 0.35 });
  const glowY = useSpring(pointerY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateSupport = () => {
      setSupportsCustomCursor(finePointerQuery.matches && !shouldReduceMotion);
    };

    updateSupport();
    finePointerQuery.addEventListener("change", updateSupport);

    return () => finePointerQuery.removeEventListener("change", updateSupport);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!supportsCustomCursor) {
      document.documentElement.classList.remove("custom-cursor-enabled");
      return undefined;
    }

    document.documentElement.classList.add("custom-cursor-enabled");

    const handlePointerMove = (event) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setIsVisible(true);
      setIsInteractive(Boolean(event.target.closest?.(INTERACTIVE_SELECTOR)));
    };
    const handlePointerLeave = () => setIsVisible(false);
    const handleWindowBlur = () => setIsVisible(false);

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      document.documentElement.classList.remove("custom-cursor-enabled");
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [pointerX, pointerY, supportsCustomCursor]);

  if (!supportsCustomCursor) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[10000]">
      <motion.span
        className="absolute left-0 top-0 h-9 w-9 rounded-full border border-[#00ff5e99] bg-[#00ff5e12] shadow-[0_0_18px_rgba(0,255,94,0.45),inset_0_0_10px_rgba(0,255,94,0.12)]"
        style={{ x: glowX, y: glowY, marginLeft: -18, marginTop: -18 }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isInteractive ? 1.55 : 1,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      />
      <motion.span
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-[#00ff5e] shadow-[0_0_12px_rgba(0,255,94,0.95)]"
        style={{ x: pointerX, y: pointerY, marginLeft: -4, marginTop: -4 }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isInteractive ? 0.7 : 1,
        }}
        transition={{ duration: 0.12 }}
      />
    </div>
  );
};

export default CustomCursor;
