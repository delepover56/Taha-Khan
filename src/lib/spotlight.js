// One spotlight for the whole app. One set of listeners, one animation frame loop.
// It only writes attributes and CSS variables, so moving the pointer never renders React.

const NEAR = 320;
const TOUCH_FADE_MS = 1100;
const LEAN_EASE = 0.09;

export const startSpotlight = (beam) => {
  const cards = document.getElementsByClassName("spot");
  const leaners = document.getElementsByClassName("lean");
  const lean = { x: 0, y: 0 };
  const aim = { x: 0, y: 0 };
  let point = null;
  let moved = false;
  let lit = null;
  let frame = 0;
  let fadeTimer = 0;

  const setLit = (card) => {
    if (card === lit) return;
    lit?.removeAttribute("data-lit");
    lit = card;
    lit?.setAttribute("data-lit", "");
  };

  const drawLight = () => {
    const { x, y } = point;

    // Read every position first.
    const target = document.elementFromPoint(x, y);
    const boxes = Array.from(cards, (card) => [card, card.getBoundingClientRect()]);

    // Then write.
    beam.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    beam.setAttribute("data-on", "");
    setLit(target?.closest(".spot") ?? null);

    boxes.forEach(([card, { left, top, right, bottom }]) => {
      const isNear =
        right > x - NEAR && left < x + NEAR && bottom > y - NEAR && top < y + NEAR;

      if (!isNear) {
        card.removeAttribute("data-near");
        return;
      }

      card.style.setProperty("--x", `${x - left}px`);
      card.style.setProperty("--y", `${y - top}px`);
      card.setAttribute("data-near", "");
    });
  };

  const drawLean = () => {
    lean.x += (aim.x - lean.x) * LEAN_EASE;
    lean.y += (aim.y - lean.y) * LEAN_EASE;

    Array.from(leaners, (scene) => {
      scene.style.setProperty("--lx", lean.x.toFixed(3));
      scene.style.setProperty("--ly", lean.y.toFixed(3));
      return scene;
    });

    return Math.abs(aim.x - lean.x) + Math.abs(aim.y - lean.y) > 0.004;
  };

  const draw = () => {
    frame = 0;

    if (moved && point) drawLight();
    moved = false;

    if (leaners.length > 0 && drawLean()) request();
  };

  const request = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const move = (x, y) => {
    point = { x, y };
    moved = true;
    request();
  };

  const off = () => {
    point = null;
    beam.removeAttribute("data-on");
    setLit(null);
    Array.from(cards, (card) => card.removeAttribute("data-near"));
  };

  const onPointerMove = ({ pointerType, clientX, clientY }) => {
    if (pointerType !== "mouse") return;
    aim.x = (clientX / window.innerWidth) * 2 - 1;
    aim.y = (clientY / window.innerHeight) * 2 - 1;
    move(clientX, clientY);
  };

  const onLeave = () => {
    aim.x = 0;
    aim.y = 0;
    off();
    request();
  };

  const onTouch = ({ touches }) => {
    window.clearTimeout(fadeTimer);
    if (touches.length > 0) move(touches[0].clientX, touches[0].clientY);
  };

  // The light stays through the glide of the scroll, then fades.
  const onTouchEnd = () => {
    window.clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(off, TOUCH_FADE_MS);
  };

  const onScroll = () => {
    if (point) move(point.x, point.y);
  };

  const passive = { passive: true };
  const root = document.documentElement;

  document.addEventListener("pointermove", onPointerMove, passive);
  root.addEventListener("mouseleave", onLeave);
  document.addEventListener("touchstart", onTouch, passive);
  document.addEventListener("touchmove", onTouch, passive);
  document.addEventListener("touchend", onTouchEnd, passive);
  document.addEventListener("touchcancel", onTouchEnd, passive);
  window.addEventListener("scroll", onScroll, passive);

  return () => {
    cancelAnimationFrame(frame);
    window.clearTimeout(fadeTimer);
    off();
    document.removeEventListener("pointermove", onPointerMove);
    root.removeEventListener("mouseleave", onLeave);
    document.removeEventListener("touchstart", onTouch);
    document.removeEventListener("touchmove", onTouch);
    document.removeEventListener("touchend", onTouchEnd);
    document.removeEventListener("touchcancel", onTouchEnd);
    window.removeEventListener("scroll", onScroll);
  };
};
