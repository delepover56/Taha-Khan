// While the stage is pinned, one swipe, wheel push, or arrow key moves exactly one project.
const STEP_MS = 750;
const PAUSE_MS = 140;
const SWIPE_PX = 24;
const BRAKE_MS = 80;

const DOWN_KEYS = ["ArrowDown", "PageDown", " "];
const UP_KEYS = ["ArrowUp", "PageUp"];

const wheelPixels = ({ deltaY, deltaMode }) => {
  if (deltaMode === WheelEvent.DOM_DELTA_LINE) return deltaY * 33;
  if (deltaMode === WheelEvent.DOM_DELTA_PAGE) return deltaY * window.innerHeight;
  return deltaY;
};

const hold = (event) => {
  if (event.cancelable) event.preventDefault();
};

// getPlaces returns the scroll position of every project, and of both ends of the stage.
export const startStageSteps = (getPlaces) => {
  let isInside = false;
  let busyUntil = 0;
  let settleTimer;
  let brakeTimer;
  let lastY = -Infinity;
  let touch = null;
  // Where a scroll came in from, until it has come to rest.
  let entry = null;
  let wheel = { at: -Infinity, size: 0, hasPaused: true };

  const isBusy = () => performance.now() < busyUntil;
  const jump = (top) => window.scrollTo({ top, behavior: "instant" });

  const releaseBrake = () => {
    clearTimeout(brakeTimer);
    brakeTimer = undefined;
    document.documentElement.style.removeProperty("overflow");
  };

  // Momentum ends when the page cannot be scrolled, so it is locked for a moment.
  const brakeAt = (top) => {
    if (brakeTimer) return;
    document.documentElement.style.overflow = "hidden";
    jump(top);
    brakeTimer = setTimeout(releaseBrake, BRAKE_MS);
  };

  const currentIndex = ({ stops }) => {
    const distances = stops.map((stop) => Math.abs(stop - window.scrollY));
    return distances.indexOf(Math.min(...distances));
  };

  const goTo = (index) => {
    const { stops, first, last } = getPlaces();
    const y = window.scrollY;
    busyUntil = performance.now() + STEP_MS;
    entry = null;
    // Nothing moves in the buffers, so skipping them cannot be seen.
    if (y >= first - 2 && y < stops[0]) jump(stops[0]);
    else if (y > stops.at(-1) && y <= last + 2) jump(stops.at(-1));
    window.scrollTo({ top: stops[index], behavior: "smooth" });
  };

  // The project to show next, or undefined when this direction leaves the stage.
  const nextIndex = (isDown) => {
    const places = getPlaces();
    const index = currentIndex(places) + (isDown ? 1 : -1);
    return places.stops[index] === undefined ? undefined : index;
  };

  // At rest, the first and last project wait at the outer end of their buffer, ready to leave.
  const settle = () => {
    if (!isInside || touch) return;
    if (isBusy()) {
      settleSoon();
      return;
    }
    entry = null;
    const { stops, first, last } = getPlaces();
    const y = window.scrollY;
    if (y <= stops[0] + 2) {
      if (y > first + 1) jump(first);
    } else if (y >= stops.at(-1) - 2) {
      if (y < last - 1) jump(last);
    } else {
      const top = stops[currentIndex({ stops })];
      if (Math.abs(top - y) > 2) window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const settleSoon = () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, PAUSE_MS);
  };

  const onWheel = (event) => {
    if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const delta = wheelPixels(event);
    if (delta === 0) return;

    const now = performance.now();
    const size = Math.abs(delta);
    const isAfterPause = now - wheel.at > PAUSE_MS;
    // A trackpad keeps sending ever smaller deltas after the fingers lift. Those are not a push.
    const isPush = isAfterPause || size >= Math.max(wheel.size, 40);
    wheel = { at: now, size, hasPaused: wheel.hasPaused || isAfterPause };

    const index = nextIndex(delta > 0);
    // One long spin never runs out of the stage. Leaving takes a new push.
    if (index === undefined && wheel.hasPaused && !isBusy()) return;

    hold(event);
    if (index === undefined || !isPush || isBusy()) return;
    wheel.hasPaused = false;
    goTo(index);
  };

  const onTouchStart = (event) => {
    const [{ clientY }] = event.touches;
    const isOnMenu = event.target.closest?.(".mobile-menu[data-open]");
    if (event.touches.length > 1 || !isInside) touch = { mode: "free" };
    else touch = { y: clientY, mode: isOnMenu ? "done" : "new" };
  };

  const onTouchMove = (event) => {
    if (!touch || touch.mode === "free") return;
    const distance = touch.y - event.touches[0].clientY;
    if (distance === 0) return;
    // A finger landing on moving content cannot be stopped. The buffer catches it instead.
    if (touch.mode === "new" && !event.cancelable) {
      touch.mode = "free";
      return;
    }

    const index = nextIndex(distance > 0);
    if (touch.mode === "new") {
      touch.mode = index === undefined && !isBusy() ? "free" : "held";
      if (touch.mode === "free") return;
    }

    hold(event);
    if (touch.mode === "done" || Math.abs(distance) < SWIPE_PX || isBusy()) return;
    touch.mode = "done";
    if (index !== undefined) goTo(index);
  };

  const onTouchEnd = (event) => {
    if (event.touches.length > 0) return;
    touch = null;
    settleSoon();
  };

  const onKeyDown = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === " " && event.target.closest?.("a, button, input, textarea")) return;
    const isUp = UP_KEYS.includes(event.key) || (event.key === " " && event.shiftKey);
    if (!isUp && !DOWN_KEYS.includes(event.key)) return;

    const index = nextIndex(!isUp);
    if (index === undefined && !isBusy()) return;
    event.preventDefault();
    if (index !== undefined && !isBusy()) goTo(index);
  };

  // These can block scrolling, so they are only attached while the stage is pinned.
  const attach = () => {
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);
  };

  const detach = () => {
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("keydown", onKeyDown);
  };

  const onScroll = () => {
    const { stops, first, last } = getPlaces();
    const y = window.scrollY;
    const isNowInside = y >= first - 2 && y <= last + 2;
    // Going back to a project from another page jumps here. That is not momentum.
    const isJump = Math.abs(y - lastY) > window.innerHeight * 1.2;
    lastY = y;

    if (isNowInside !== isInside) {
      isInside = isNowInside;
      if (isInside) {
        if (!isJump) entry = y < (first + last) / 2 ? "top" : "bottom";
        busyUntil = performance.now() + STEP_MS;
        wheel = { at: performance.now(), size: 0, hasPaused: false };
        attach();
      } else {
        entry = null;
        detach();
      }
    }
    if (!isInside) return;

    // A hard swipe into the stage stops at its first project, or its last one from below.
    // A finger still dragging is only sent back inside the buffer, where nothing moves.
    if (entry === "top") {
      if (!touch && y > first) brakeAt(first);
      else if (y > (first + stops[0]) / 2) jump(first);
    } else if (entry === "bottom") {
      if (!touch && y < last) brakeAt(last);
      else if (y < (last + stops.at(-1)) / 2) jump(last);
    }
    settleSoon();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  window.addEventListener("touchcancel", onTouchEnd, { passive: true });
  onScroll();

  return {
    goTo,
    stop: () => {
      clearTimeout(settleTimer);
      releaseBrake();
      detach();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    },
  };
};
