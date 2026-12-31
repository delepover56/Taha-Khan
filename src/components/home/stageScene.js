import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { startStageSteps } from "@/components/home/stageSteps";

gsap.registerPlugin(ScrollTrigger);
// A phone's address bar resizes the window mid-scroll. The scroll length is in svh, so it holds.
ScrollTrigger.config({ ignoreMobileResize: true });

const COMPACT_QUERY = "(max-width: 1023px)";

// CSS keeps the stage in place. Scrolling swaps the project standing on it.
export const buildStageScene = (stage) => {
  const pin = stage.querySelector("[data-pin]");
  const slides = gsap.utils.toArray("[data-slide]", stage);
  const buttons = gsap.utils.toArray("[data-go]", stage);
  const stops = gsap.utils.toArray("[data-stop]", stage);
  const edges = gsap.utils.toArray("[data-edge]", stage);
  const pinTop = () => parseFloat(getComputedStyle(pin).top);
  const last = slides.length - 1;
  let timeline;
  let isActive = true;

  const mark = ({ progress }) => {
    const current = Math.round(progress * last);
    buttons.forEach((button, index) => {
      if (index === current) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
  };

  // How far a screen travels, in percent of its own height. On a phone the screens are small next
  // to the stage, so the distance is measured to take them fully out of it, with
  // room to spare for the stage growing when the address bar hides.
  const isCompact = () => window.matchMedia(COMPACT_QUERY).matches;
  const below = (_, screen) =>
    isCompact() ? ((pin.clientHeight - screen.offsetTop) / screen.offsetHeight) * 100 + 55 : 130;
  const above = (_, screen) =>
    isCompact() ? (screen.offsetTop / screen.offsetHeight) * -100 - 155 : -150;

  const context = gsap.context(() => {
    timeline = gsap.timeline({
      defaults: { ease: "power2.inOut", duration: 0.6 },
      scrollTrigger: {
        trigger: stage,
        start: () => `top ${pinTop() - stops[0].offsetTop}px`,
        end: () => `+=${stops[last].offsetTop - stops[0].offsetTop}`,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: mark,
        onRefresh: mark,
      },
    });

    slides.forEach((slide, index) => {
      const part = (name) => slide.querySelector(`[data-part="${name}"]`);

      if (index > 0) {
        const at = index - 0.8;
        timeline
          .fromTo(slide, { visibility: "hidden" }, { visibility: "visible", duration: 0.001 }, at)
          .fromTo(part("glow"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, at)
          .fromTo(part("screen"), { yPercent: below, rotation: 14 }, { yPercent: 0, rotation: 0 }, at)
          .fromTo(
            part("name"),
            { xPercent: 14, opacity: 0 },
            { xPercent: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
            at + 0.3
          )
          .fromTo(part("info"), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25 }, at + 0.35);
      }

      if (index < last) {
        const at = index + 0.2;
        timeline
          .to(part("screen"), { yPercent: above, rotation: -14 }, at)
          .to(part("name"), { xPercent: -14, opacity: 0, duration: 0.25, ease: "power2.in" }, at)
          .to(part("info"), { opacity: 0, duration: 0.2 }, at)
          .set(slide, { visibility: "hidden" }, at + 0.6);
      }
    });

    timeline.to({}, { duration: 0.001 }, last - 0.001);
  }, stage);

  const steps = startStageSteps(() => {
    const top = stage.getBoundingClientRect().top + window.scrollY - pinTop();
    return {
      stops: stops.map((stop) => top + stop.offsetTop),
      first: top,
      last: top + edges[1].offsetTop,
    };
  });

  const goTo = (event) => steps.goTo(buttons.indexOf(event.currentTarget));

  buttons.forEach((button) => button.addEventListener("click", goTo));
  document.fonts?.ready.then(() => isActive && ScrollTrigger.refresh());

  return () => {
    isActive = false;
    steps.stop();
    buttons.forEach((button) => button.removeEventListener("click", goTo));
    context.revert();
  };
};
