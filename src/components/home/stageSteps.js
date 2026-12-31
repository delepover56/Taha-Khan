// While the stage is pinned, the page stands still and every swipe, wheel push, or arrow key moves
// one project. The project follows the finger, and a new swipe can start before the last has ended.
const QUIET_MS = 140;
const WHEEL_LOCK_MS = 520;
const SLOP_PX = 4;
const BRAKE_MS = 80;
const FLICK_SPEED = 0.25;

const SWIPE_SECONDS = 0.55;
const STEP_SECONDS = 0.8;
const RETURN_SECONDS = 0.4;

const DOWN_KEYS = ["ArrowDown", "PageDown", " "];
const UP_KEYS = ["ArrowUp", "PageUp"];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const wheelPixels = ({ deltaY, deltaMode }) => {
  if (deltaMode === WheelEvent.DOM_DELTA_LINE) return deltaY * 33;
  if (deltaMode === WheelEvent.DOM_DELTA_PAGE) return deltaY * window.innerHeight;
  return deltaY;
};

const hold = (event) => {
  if (event.cancelable) event.preventDefault();
};

export const startStageSteps = ({ stage, pin, last, startAt, getPosition, drag, show }) => {
  let index = 0;
  // The scroll positions between which the stage is pinned.
  let top = 0;
  let bottom = 0;
  let isInside = false;
  let canLeave = true;
  let isArriving = false;
  let lastY = window.scrollY;
  let lastInputAt = -Infinity;
  let lockedUntil = 0;
  let quietTimer;
  let brakeTimer;
  let touch = null;
  let wheel = { at: -Infinity, size: 0, hasPaused: true };

  const measure = () => {
    top = stage.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(pin).top);
    bottom = top + stage.offsetHeight - pin.offsetHeight;
  };

  const jump = (y) => {
    lastY = y;
    window.scrollTo({ top: y, behavior: "instant" });
  };

  // The page cannot be seen moving here, so it waits wherever the next swipe needs it: at the way
  // out for the first and last project, and in the middle for the rest.
  const getDockY = () => (index === 0 ? top : index === last ? bottom : (top + bottom) / 2);

  const dock = () => {
    const y = getDockY();
    canLeave = true;
    if (Math.abs(window.scrollY - y) > 1) jump(y);
  };

  const releaseBrake = () => {
    clearTimeout(brakeTimer);
    brakeTimer = undefined;
    document.documentElement.style.removeProperty("overflow");
  };

  // Momentum ends when the page cannot be scrolled, so it is locked for a moment. Otherwise it
  // runs on unseen, and the next swipe would land on a moving page.
  const brake = () => {
    if (brakeTimer) return;
    document.documentElement.style.overflow = "hidden";
    brakeTimer = setTimeout(releaseBrake, BRAKE_MS);
    dock();
  };

  const go = (next, seconds) => {
    index = next;
    canLeave = false;
    show(index, seconds);
  };

  const goTo = (next) => {
    go(next, STEP_SECONDS);
    if (isInside) dock();
  };

  // A screen reader scrolls the page without any of the inputs below.
  const isScrolledByReader = () => !isArriving && performance.now() - lastInputAt > 3000;

  const onQuiet = () => {
    if (!isInside || touch) return;
    const moved = window.scrollY - getDockY();
    const isUnexplained = isScrolledByReader();
    isArriving = false;
    if (isUnexplained && Math.abs(moved) > 40) {
      const next = clamp(index + Math.sign(moved), 0, last);
      if (next !== index) go(next, STEP_SECONDS);
    }
    dock();
  };

  const waitForQuiet = () => {
    clearTimeout(quietTimer);
    quietTimer = setTimeout(onQuiet, QUIET_MS);
  };

  const onTouchStart = (event) => {
    lastInputAt = performance.now();
    if (event.touches.length > 1 || !isInside) {
      touch = { mode: "free" };
      return;
    }
    const y = event.touches[0].clientY;
    const isOnMenu = event.target.closest?.(".mobile-menu[data-open]");
    dock();
    touch = { mode: isOnMenu ? "still" : "new", startY: y, y, at: event.timeStamp, speed: 0 };
  };

  const onTouchMove = (event) => {
    if (!touch || touch.mode === "free") return;
    const y = event.touches[0].clientY;

    if (touch.mode === "new") {
      const distance = touch.startY - y;
      if (Math.abs(distance) < SLOP_PX) return;
      const next = index + Math.sign(distance);
      if (next < 0 || next > last) {
        // Past the first or last project the page scrolls on, once that project has been seen.
        touch.mode = Math.abs(getPosition() - index) < 0.25 ? "free" : "still";
        if (touch.mode === "free") return;
      } else {
        touch.mode = "drag";
        touch.dragY = touch.startY - Math.sign(distance) * SLOP_PX;
        touch.from = getPosition();
      }
    }

    hold(event);
    // A finger that lands on a moving page cannot stop it. That goes unseen, and ends by itself.
    if (!event.cancelable) isArriving = true;
    if (touch.mode === "still") return;

    const elapsed = event.timeStamp - touch.at;
    if (elapsed > 0) touch.speed = touch.speed * 0.3 + ((touch.y - y) / elapsed) * 0.7;
    touch.y = y;
    touch.at = event.timeStamp;
    const position = touch.from + (touch.dragY - y) / (window.innerHeight * 0.6);
    drag(clamp(position, Math.max(index - 1, 0), Math.min(index + 1, last)));
  };

  const onTouchEnd = (event) => {
    if (event.touches.length > 0) return;
    const ended = touch;
    touch = null;
    lastInputAt = performance.now();
    waitForQuiet();
    if (ended?.mode !== "drag") return;

    const distance = ended.startY - ended.y;
    const isHeldStill = event.timeStamp - ended.at > 100;
    const speed = isHeldStill ? 0 : ended.speed;
    let direction = 0;
    if (Math.abs(speed) > FLICK_SPEED) {
      if (Math.sign(speed) === Math.sign(distance)) direction = Math.sign(distance);
    } else if (Math.abs(distance) > window.innerHeight * 0.15) {
      direction = Math.sign(distance);
    }

    const next = clamp(index + direction, 0, last);
    if (next === index) show(index, RETURN_SECONDS);
    else go(next, SWIPE_SECONDS);
  };

  const onWheel = (event) => {
    if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const delta = wheelPixels(event);
    if (delta === 0) return;

    const now = performance.now();
    const size = Math.abs(delta);
    const isAfterPause = now - wheel.at > QUIET_MS;
    // A trackpad keeps sending ever smaller deltas after the fingers lift. Those are not a push.
    const isPush = isAfterPause || size >= Math.max(wheel.size, 40);
    const isLocked = now < lockedUntil;
    const next = index + Math.sign(delta);
    const isWayOut = next < 0 || next > last;
    wheel = { at: now, size, hasPaused: wheel.hasPaused || isAfterPause };
    lastInputAt = now;

    // One long spin never runs out of the stage. Leaving takes a new push.
    if (isWayOut && wheel.hasPaused && !isLocked) {
      dock();
      return;
    }
    hold(event);
    if (isWayOut || isLocked || !isPush) return;
    wheel.hasPaused = false;
    lockedUntil = now + WHEEL_LOCK_MS;
    goTo(next);
  };

  const onKeyDown = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === " " && event.target.closest?.("a, button, input, textarea")) return;
    const isUp = UP_KEYS.includes(event.key) || (event.key === " " && event.shiftKey);
    if (!isUp && !DOWN_KEYS.includes(event.key)) return;

    const now = performance.now();
    const next = index + (isUp ? -1 : 1);
    const isLocked = now < lockedUntil;
    lastInputAt = now;
    if ((next < 0 || next > last) && !isLocked) {
      dock();
      return;
    }
    event.preventDefault();
    if (isLocked) return;
    lockedUntil = now + WHEEL_LOCK_MS;
    goTo(next);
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
    const y = window.scrollY;
    const wasAt = lastY;
    lastY = y;

    if (y < top - 2 || y > bottom + 2) {
      if (isInside) {
        isInside = false;
        detach();
      }
      // Out of sight, the stage gets ready to be entered from this side.
      const side = y < top ? 0 : last;
      const distance = y < top ? top - y : y - bottom;
      if (index !== side && distance > window.innerHeight) go(side, 0);
      return;
    }

    if (!isInside) {
      isInside = true;
      isArriving = true;
      lockedUntil = performance.now() + WHEEL_LOCK_MS;
      wheel = { at: performance.now(), size: 0, hasPaused: false };
      attach();
    }

    if (!touch && Math.abs(y - wasAt) > 1 && !isScrolledByReader()) {
      brake();
      return;
    }

    // Under a finger that could not be stopped, the page is kept inside until it lifts.
    const room = (bottom - top) / 4;
    const isNearBottom = y > wasAt && y > bottom - room && y < bottom - 1;
    const isNearTop = y < wasAt && y < top + room && y > top + 1;
    if ((isNearBottom && (index < last || !canLeave)) || (isNearTop && (index > 0 || !canLeave))) {
      jump((top + bottom) / 2);
    }
    waitForQuiet();
  };

  measure();
  if (lastY >= top - 2 && lastY <= bottom + 2) go(startAt, 0);
  else if (lastY > bottom) go(last, 0);
  canLeave = true;
  onScroll();

  // Anything above the stage that opens or closes moves it.
  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  observer.observe(pin);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  window.addEventListener("touchcancel", onTouchEnd, { passive: true });

  return {
    goTo,
    stop: () => {
      clearTimeout(quietTimer);
      releaseBrake();
      observer.disconnect();
      detach();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    },
  };
};
