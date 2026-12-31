import { useEffect } from "react";
import { startSpotlight } from "@/lib/spotlight";
import { useMediaQuery } from "@/lib/useMediaQuery";

// Mount once. The light only shows on elements with the "spot" class, never on the page behind.
const Spotlight = () => {
  const isCalm = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (isCalm) return undefined;
    return startSpotlight();
  }, [isCalm]);

  return null;
};

export default Spotlight;
