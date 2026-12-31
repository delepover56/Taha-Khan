import { gsap } from "gsap";
import { startStageSteps } from "@/components/home/stageSteps";

const COMPACT_QUERY = "(max-width: 1023px)";
// In the timeline, project n rests at time n and changes to the next between these two points.
const CHANGE_START = 0.2;
const CHANGE_LENGTH = 0.6;

// The project on show, kept for coming back from another page.
let lastShown = 0;

// How far a screen travels, in percent of its own height. On a phone the screens are small next
// to the stage, so the distance is measured to take them fully out of it, with room to spare for
// the stage growing when the address bar hides.
const buildTimeline = (pin, slides) => {
  const isCompact = window.matchMedia(COMPACT_QUERY).matches;
  const below = (screen) =>
    isCompact ? ((pin.clientHeight - screen.offsetTop) / screen.offsetHeight) * 100 + 55 : 130;
  const above = (screen) =>
    isCompact ? (screen.offsetTop / screen.offsetHeight) * -100 - 155 : -150;

  const timeline = gsap.timeline({
    paused: true,
    defaults: { ease: "none", duration: CHANGE_LENGTH },
  });
  const last = slides.length - 1;

  slides.forEach((slide, index) => {
    const part = (name) => slide.querySelector(`[data-part="${name}"]`);
    const screen = part("screen");

    if (index > 0) {
      const at = index - 1 + CHANGE_START;
      timeline
        .fromTo(slide, { visibility: "hidden" }, { visibility: "visible", duration: 0.001 }, at)
        .fromTo(part("glow"), { opacity: 0 }, { opacity: 1, duration: 0.5 }, at)
        .fromTo(
          screen,
          { yPercent: below(screen), rotation: 14 },
          { yPercent: 0, rotation: 0 },
          at
        )
        .fromTo(
          part("name"),
          { xPercent: 14, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 0.3 },
          at + 0.3
        )
        .fromTo(part("info"), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25 }, at + 0.35);
    }

    if (index < last) {
      const at = index + CHANGE_START;
      timeline
        .to(screen, { yPercent: above(screen), rotation: -14 }, at)
        .to(part("name"), { xPercent: -14, opacity: 0, duration: 0.25 }, at)
        .to(part("info"), { opacity: 0, duration: 0.2 }, at)
        .set(slide, { visibility: "hidden" }, at + CHANGE_LENGTH);
    }
  });

  return timeline;
};

// CSS keeps the stage in place while the page scrolls. The projects on it are moved from here.
export const buildStageScene = (stage) => {
  const pin = stage.querySelector("[data-pin]");
  const slides = gsap.utils.toArray("[data-slide]", stage);
  const buttons = gsap.utils.toArray("[data-go]", stage);
  // 1.5 is halfway between the second and the third project.
  const state = { position: 0 };
  let timeline;
  let width = window.innerWidth;

  const render = () => {
    const from = Math.floor(state.position);
    timeline.time(from + CHANGE_START + (state.position - from) * CHANGE_LENGTH);
  };

  const context = gsap.context(() => {});
  const build = () => {
    context.revert();
    context.add(() => {
      timeline = buildTimeline(pin, slides);
    });
    render();
  };

  const mark = (index) => {
    lastShown = index;
    buttons.forEach((button, place) => {
      if (place === index) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  };

  const drag = (position) => {
    gsap.killTweensOf(state);
    state.position = position;
    render();
  };

  const show = (index, duration) => {
    mark(index);
    if (duration === 0) {
      drag(index);
      return;
    }
    gsap.to(state, {
      position: index,
      duration,
      ease: "power3.out",
      overwrite: true,
      onUpdate: render,
    });
  };

  const onResize = () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    build();
  };

  build();
  const steps = startStageSteps({
    stage,
    pin,
    last: slides.length - 1,
    startAt: lastShown,
    getPosition: () => state.position,
    drag,
    show,
  });
  const onButton = (event) => steps.goTo(buttons.indexOf(event.currentTarget));

  // Every screenshot is ready before it is needed, so none has to load halfway through a swipe.
  stage.querySelectorAll("img").forEach((image) => {
    image.loading = "eager";
    image.decode().catch(() => {});
  });
  buttons.forEach((button) => button.addEventListener("click", onButton));
  window.addEventListener("resize", onResize);

  return () => {
    steps.stop();
    buttons.forEach((button) => button.removeEventListener("click", onButton));
    window.removeEventListener("resize", onResize);
    gsap.killTweensOf(state);
    context.revert();
  };
};
