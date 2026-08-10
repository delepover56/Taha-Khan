import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { StarBorder } from "@/components/reactbits";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ProjectDetailsDialog = ({ project, onClose }) => {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;

    const previousActiveElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = Array.from(
        dialogRef.current?.querySelectorAll(FOCUSABLE_SELECTOR) ?? []
      );

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus?.();
    };
  }, [onClose, project]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
          className="fixed inset-0 z-[300] flex items-center justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-md xs:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          role="presentation"
        >
          <motion.section
            ref={dialogRef}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            aria-describedby="project-dialog-description"
            className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#00ff5e38] bg-[#07100b] shadow-[0_28px_80px_rgba(0,0,0,0.78),0_0_42px_rgba(0,255,94,0.1)]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={`Close ${project.name} project details`}
          className="poppins-semibold absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#00ff5e55] bg-[#06180fe8] text-xl text-[#c7ffd8] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-colors hover:border-[#00ff5e99] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff5e88] xs:right-4 xs:top-4"
        >
          <span aria-hidden="true">&times;</span>
        </button>

        <div className="relative h-[clamp(13rem,38vh,22rem)] w-full overflow-hidden rounded-t-3xl bg-[#050a08]">
          <img
            src={project.image}
            alt={project.alt}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="eager"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#07100b] via-transparent to-black/10" />
        </div>

        <div className="p-5 xs:p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="poppins-semibold rounded-full border border-[#00ff5e55] bg-[#00ff5e14] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#c7ffd8]">
              {project.status}
            </span>
            <span className="poppins rounded-full border border-[#00ff5e2a] bg-[#06180f] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#7feaa0]">
              {project.category}
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <h2
              id="project-dialog-title"
              className="merienda type-h2 max-w-2xl text-white"
            >
              {project.name}
            </h2>
            <div className="flex shrink-0 items-center gap-2" aria-hidden="true">
              {(project.tech ?? []).map((techIcon, index) => (
                <img
                  key={`${project.name}-dialog-tech-${index}`}
                  src={techIcon}
                  alt=""
                  width="24"
                  height="24"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-6 w-6 object-contain"
                />
              ))}
            </div>
          </div>

          <p
            id="project-dialog-description"
            className="poppins type-body mt-4 leading-relaxed text-[#c7ffd8]"
          >
            {project.description}
          </p>

          <div className="mt-6">
            <h3 className="poppins-semibold text-xs uppercase tracking-[0.24em] text-[#7feaa0]">
              Tech stack
            </h3>
            <div
              className="mt-3 flex flex-wrap gap-2"
              aria-label={`${project.name} technology stack`}
            >
              {(project.stack ?? []).map((item) => (
                <span
                  key={item}
                  className="poppins rounded-full border border-[#00ff5e2a] bg-[#06180f] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#9fffbf]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {project.link && (
            <div className="mt-7">
              <StarBorder
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} live site`}
                className="poppins-semibold w-full rounded-full text-center text-[10px] uppercase tracking-[0.24em] hover:text-white sm:w-max"
                contentClassName="flex min-h-10 items-center justify-center px-5 py-0"
              >
                View Live Site
              </StarBorder>
            </div>
          )}
        </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ProjectDetailsDialog;

