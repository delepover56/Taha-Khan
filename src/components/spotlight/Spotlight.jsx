import { useEffect, useRef } from "react";
import { startSpotlight } from "@/lib/spotlight";
import { useMediaQuery } from "@/lib/useMediaQuery";

// Mount once. Any element with the "spot" class then reacts to the light.
const Spotlight = () => {
  const beamRef = useRef(null);
  const isCalm = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (isCalm) return undefined;
    return startSpotlight(beamRef.current);
  }, [isCalm]);

  return <div ref={beamRef} aria-hidden="true" className="spot-beam" />;
};

export default Spotlight;
