import { useEffect } from "react";

const ContentProtection = () => {
  useEffect(() => {
    const isImageTarget = (target) => target instanceof Element && Boolean(target.closest("img"));

    const preventImageContextMenu = (event) => {
      if (isImageTarget(event.target)) event.preventDefault();
    };

    const preventImageDrag = (event) => {
      if (isImageTarget(event.target)) event.preventDefault();
    };

    document.addEventListener("contextmenu", preventImageContextMenu);
    document.addEventListener("dragstart", preventImageDrag);

    return () => {
      document.removeEventListener("contextmenu", preventImageContextMenu);
      document.removeEventListener("dragstart", preventImageDrag);
    };
  }, []);

  return null;
};

export default ContentProtection;
