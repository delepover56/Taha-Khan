import { useCallback, useState } from "react";

// Remembers what was opened and the element it was opened from, so a dialog can grow out of it.
export const useSelection = () => {
  const [selection, setSelection] = useState(null);

  const open = useCallback((event, item) => {
    setSelection({ item, origin: event.currentTarget.closest("[data-origin]") });
  }, []);
  const close = useCallback(() => setSelection(null), []);

  return { selection, open, close };
};
