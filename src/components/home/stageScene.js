import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// CSS keeps the stage in place. Scrolling swaps the project standing on it.
export const buildStageScene = (stage) => {
  const slides = gsap.utils.toArray("[data-slide]", stage);
  const buttons = gsap.utils.toArray("[data-go]", stage);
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

  const context = gsap.context(() => {
    timeline = gsap.timeline({
      defaults: { ease: "power2.inOut", duration: 0.6 },
      scrollTrigger: {
        trigger: stage,
        start: "top 96px",
        end: "bottom bottom",
        scrub: 0.5,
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
          .fromTo(part("screen"), { yPercent: 130, rotation: 14 }, { yPercent: 0, rotation: 0 }, at)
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
          .to(part("screen"), { yPercent: -150, rotation: -14 }, at)
          .to(part("name"), { xPercent: -14, opacity: 0, duration: 0.25, ease: "power2.in" }, at)
          .to(part("info"), { opacity: 0, duration: 0.2 }, at)
          .set(slide, { visibility: "hidden" }, at + 0.6);
      }
    });

    timeline.to({}, { duration: 0.001 }, last - 0.001);
  }, stage);

  const goTo = (event) => {
    const { start, end } = timeline.scrollTrigger;
    const index = buttons.indexOf(event.currentTarget);
    window.scrollTo({ top: start + ((end - start) * index) / last, behavior: "smooth" });
  };

  buttons.forEach((button) => button.addEventListener("click", goTo));
  document.fonts?.ready.then(() => isActive && ScrollTrigger.refresh());

  return () => {
    isActive = false;
    buttons.forEach((button) => button.removeEventListener("click", goTo));
    context.revert();
  };
};
