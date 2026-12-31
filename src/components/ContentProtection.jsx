import { useEffect } from "react";

// Form fields keep paste and spell check. Email and phone links keep "copy address".
const MENU_ALLOWED = 'input, textarea, a[href^="mailto:"], a[href^="tel:"]';

const isIn = (target, selector) => target instanceof Element && Boolean(target.closest(selector));

// Reads the key's position, so it works on every keyboard layout and with Option held on a Mac.
const isSaveOrInspectShortcut = ({ code, ctrlKey, metaKey, shiftKey, altKey }) => {
  if (code === "F12") return true;
  if (ctrlKey && !altKey) {
    return shiftKey
      ? ["KeyI", "KeyJ", "KeyC", "KeyK"].includes(code)
      : ["KeyS", "KeyU"].includes(code);
  }
  if (metaKey) {
    return altKey ? ["KeyI", "KeyJ", "KeyC", "KeyU"].includes(code) : code === "KeyS";
  }
  return false;
};

// Stops casual saving only. Files opened by their address are turned away in vercel.json.
const ContentProtection = () => {
  useEffect(() => {
    const blockMenu = (event) => {
      if (!isIn(event.target, MENU_ALLOWED)) event.preventDefault();
    };
    const blockDrag = (event) => {
      if (!isIn(event.target, "input, textarea")) event.preventDefault();
    };
    const blockShortcut = (event) => {
      if (isSaveOrInspectShortcut(event)) event.preventDefault();
    };

    window.addEventListener("contextmenu", blockMenu, true);
    window.addEventListener("dragstart", blockDrag, true);
    window.addEventListener("keydown", blockShortcut, true);

    return () => {
      window.removeEventListener("contextmenu", blockMenu, true);
      window.removeEventListener("dragstart", blockDrag, true);
      window.removeEventListener("keydown", blockShortcut, true);
    };
  }, []);

  return null;
};

export default ContentProtection;
