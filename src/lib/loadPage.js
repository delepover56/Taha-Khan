const RELOAD_KEY = "page-reloaded-at";
const RELOAD_GAP = 10_000;

// One automatic reload at a time, so a file that is really broken cannot loop.
const canReload = () => {
  if (!navigator.onLine) return false;

  try {
    const now = Date.now();
    if (now - Number(sessionStorage.getItem(RELOAD_KEY)) < RELOAD_GAP) return false;
    sessionStorage.setItem(RELOAD_KEY, String(now));
    return true;
  } catch {
    return false;
  }
};

// Every deployment renames the page files, so a tab opened before it asks for files that are
// gone. Reloading picks up the new version on the page the visitor was opening.
export const loadPage = (load) => async () => {
  try {
    return await load();
  } catch (error) {
    if (!canReload()) throw error;

    // The "not found" answer can be cached under this name; replace it in case the file returns.
    const [url] = String(error?.message).match(/https?:\/\/\S+\.js/) ?? [];
    if (url) await fetch(url, { cache: "reload" }).catch(() => {});

    window.location.reload();
    return new Promise(() => {});
  }
};
