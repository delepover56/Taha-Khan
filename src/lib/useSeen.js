import { useEffect, useRef } from "react";

// Marks an element with data-seen. With once: false it follows the element on and off screen.
export const useSeen = ({ once = true, rootMargin = "0px 0px -18% 0px" } = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.setAttribute("data-seen", "");
          if (once) observer.disconnect();
        } else if (!once) {
          element.removeAttribute("data-seen");
        }
      },
      { rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, rootMargin]);

  return ref;
};
