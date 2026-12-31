import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import projects from "@/data/projectsData.json";
import { getProjectLinks, getProjectSummary, projectImage } from "@/lib/projects";
import { useMediaQuery } from "@/lib/useMediaQuery";

// A phone on its side is too short for the stage, so it keeps the swipe row.
const STAGE_QUERY = [
  "(max-width: 1023px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)",
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
].join(", ");
const LIGHTS = [
  "var(--color-violet)",
  "color-mix(in srgb, var(--color-cyan) 62%, var(--color-page))",
  "color-mix(in srgb, var(--color-muted) 52%, var(--color-line))",
];

const featured = projects.filter((project) => project.featured);

// A long name takes two lines on a phone. This finds the letters in its longer line, to size it.
const phoneLines = (name) => {
  if (name.length <= 14) return { "--lines": 1, "--line": name.length };
  const words = name.split(" ");
  const splits = words.slice(1).map((_, index) => {
    const first = words.slice(0, index + 1).join(" ").length;
    return Math.max(first, name.length - first - 1);
  });
  return { "--lines": 2, "--line": Math.min(name.length, ...splits) };
};

const Slide = ({ project, index }) => {
  const github = getProjectLinks(project.github)[0];

  return (
    <li
      data-slide
      className="stage__slide spot card"
      style={{
        "--light": LIGHTS[index % LIGHTS.length],
        "--letters": project.name.length,
        ...phoneLines(project.name),
      }}
    >
      <div data-part="glow" aria-hidden="true" className="stage__glow" />
      <h3 data-part="name" className="stage__name order-2">
        {project.name}
      </h3>
      <div data-part="screen" className="stage__screen order-1">
        <img
          {...projectImage(project)}
          alt={project.alt}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1024px) 660px, 92vw"
        />
      </div>
      <div data-part="info" className="stage__info order-3">
        <p className="copy">{getProjectSummary(project)}</p>
        <div className="flex shrink-0 gap-3">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View Live: ${project.name}`}
              className="btn btn-solid max-lg:flex-1"
            >
              View Live
            </a>
          ) : (
            <p className="flex min-h-11 items-center text-sm text-muted">{project.status}</p>
          )}
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub: ${project.name}`}
              className="btn btn-quiet max-lg:flex-1"
            >
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </li>
  );
};

const FeaturedStage = () => {
  const ref = useRef(null);
  const [hasFailed, setHasFailed] = useState(false);
  const isStage = useMediaQuery(STAGE_QUERY) && !hasFailed;

  useEffect(() => {
    if (!isStage) return undefined;

    const stage = ref.current;
    let isActive = true;
    let stop;

    // GSAP is only downloaded once the stage is about to be reached.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("@/components/home/stageScene")
          .then(({ buildStageScene }) => {
            if (isActive) stop = buildStageScene(stage);
          })
          .catch(() => {
            if (isActive) setHasFailed(true);
          });
      },
      { rootMargin: "1000px 0px" }
    );
    observer.observe(stage);

    return () => {
      isActive = false;
      observer.disconnect();
      stop?.();
    };
  }, [isStage]);

  return (
    <section
      ref={ref}
      aria-labelledby="featured-heading"
      data-mode={isStage ? "stage" : "row"}
      className="stage"
      style={{ "--count": featured.length }}
    >
      {isStage ? (
        <div aria-hidden="true">
          <span data-edge className="stage__stop stage__stop--first" />
          {featured.map((project, index) => (
            <span key={project.name} data-stop className="stage__stop" style={{ "--i": index }} />
          ))}
          <span data-edge className="stage__stop stage__stop--last" />
        </div>
      ) : null}
      <div data-pin className="stage__pin">
        <div className="stage__heading">
          <h2 id="featured-heading" className="title-lg">
            Featured projects
          </h2>
          <Link to="/portfolio" className={isStage ? "btn btn-quiet" : "text-link shrink-0"}>
            View Projects
          </Link>
        </div>
        <ul className="stage__track">
          {featured.map((project, index) => (
            <Slide key={project.name} project={project} index={index} />
          ))}
        </ul>
        <div className="stage__nav">
          {featured.map((project, index) => (
            <button
              key={project.name}
              type="button"
              data-go
              aria-label={`Show ${project.name}`}
              aria-current={index === 0 ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedStage;
