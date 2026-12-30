import * as m from "motion/react-m";
import ProjectLinks from "@/components/projects/ProjectLinks";
import TechIcons from "@/components/projects/TechIcons";
import { LEAD_IMAGE_SIZES, getProjectSummary, projectImage } from "@/lib/projects";
import { useSeen } from "@/lib/useSeen";

const EASE = [0.2, 0.7, 0.2, 1];
const HIDDEN = { opacity: 0, scale: 0.94 };
const SHOWN = { opacity: 1, scale: 1 };
const TRANSITION = { duration: 0.24, ease: EASE, layout: { duration: 0.5, ease: EASE } };

// The ref goes to the card itself: AnimatePresence needs it to lift a leaving card out of the grid.
const ProjectCard = ({ ref, project, shape, isFirst, onOpen }) => {
  const shotRef = useSeen({ rootMargin: "0px 0px -8% 0px" });

  return (
    <m.li
      ref={ref}
      layout="position"
      initial={HIDDEN}
      animate={SHOWN}
      exit={HIDDEN}
      transition={TRANSITION}
      data-origin
      data-shape={shape}
      className="work__card spot card"
    >
      <div ref={shotRef} className="work__shot">
        <img
          {...projectImage(project)}
          alt={project.alt}
          loading={isFirst ? "eager" : "lazy"}
          fetchPriority={isFirst ? "high" : "auto"}
          decoding="async"
          sizes={LEAD_IMAGE_SIZES.portfolio}
        />
      </div>

      <div className="work__body">
        <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-ink">
          {project.name}
        </h3>
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-cyan">{project.category}</p>
          <TechIcons icons={project.tech} />
        </div>
        <p className="work__summary copy">{getProjectSummary(project)}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-4">
          <div className="relative z-2 flex flex-wrap gap-2 xl:gap-3">
            <ProjectLinks project={project} />
          </div>
          {/* Stretched over the card, so a click anywhere opens the details. */}
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`Read more about ${project.name}`}
            onClick={(event) => onOpen(event, project)}
            className="text-link px-1 after:absolute after:inset-0 after:z-1"
          >
            Read more
          </button>
        </div>
      </div>
    </m.li>
  );
};

export default ProjectCard;
