import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { DialogHost } from "@/components/dialog/Dialog";
import PageIntro from "@/components/layout/PageIntro";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectDialog from "@/components/projects/ProjectDialog";
import ProjectFilters from "@/components/projects/ProjectFilters";
import { useAppLoader } from "@/context/loaderContext";
import { useSelection } from "@/lib/useSelection";
import "@/components/projects/projects.css";

const FILTERS = ["All", "Frontend", "React", "MERN", "Full Stack", "WordPress", "Shopify"];

const matchesFilter = (project, filter) => filter === "All" || project.filters?.includes(filter);

// One full row first, then pairs that swap sides. A card left without a partner gets its own row.
const getShape = (index, total) => {
  if (index === 0) return "row";
  if (index === total - 1 && total % 2 === 0) return "row-flipped";

  const pair = Math.floor((index - 1) / 2);
  const isLeft = index % 2 === 1;
  return isLeft === (pair % 2 === 0) ? "wide" : "narrow";
};

const TITLE = (
  <>
    Featured <span className="whitespace-nowrap">Front-End</span> Development Projects
  </>
);

const Strong = ({ children }) => <span className="font-medium text-ink">{children}</span>;

const Portfolio = () => {
  const { markRouteReady, projects, projectsStatus } = useAppLoader();
  const [activeFilter, setActiveFilter] = useState("All");
  const { selection, open, close } = useSelection();

  useEffect(() => {
    markRouteReady();
  }, [markRouteReady]);

  const counts = Object.fromEntries(
    FILTERS.map((filter) => [
      filter,
      projects.filter((project) => matchesFilter(project, filter)).length,
    ])
  );
  const filters = FILTERS.filter((filter) => filter === "All" || counts[filter] > 0);
  const visibleProjects = projects.filter((project) => matchesFilter(project, activeFilter));

  return (
    <section aria-labelledby="portfolio-heading" className="flex flex-col gap-5">
      <PageIntro id="portfolio-heading" title={TITLE}>
        <p className="copy">
          Explore a selection of projects that reflect my experience building responsive websites,
          modern user interfaces, and e-commerce solutions. From <Strong>React</Strong> applications
          to <Strong>WordPress</Strong>, <Strong>WooCommerce</Strong>, and <Strong>Shopify</Strong>{" "}
          websites, each project emphasizes clean code, responsive design, accessibility,
          performance, and technical SEO.
        </p>
      </PageIntro>

      <h2 className="sr-only">Browse Projects</h2>
      <ProjectFilters
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        counts={counts}
      />
      <p role="status" className="sr-only">
        {activeFilter}: {visibleProjects.length}
      </p>

      {visibleProjects.length > 0 ? (
        <MotionConfig reducedMotion="user">
          <ul aria-label="Project gallery" className="work">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  shape={getShape(index, visibleProjects.length)}
                  isFirst={index === 0}
                  onOpen={open}
                />
              ))}
            </AnimatePresence>
          </ul>
        </MotionConfig>
      ) : (
        <div className="panel p-5 md:p-8">
          {projectsStatus === "error" ? (
            <p className="text-danger">
              Projects are temporarily unavailable. Please check back soon.
            </p>
          ) : (
            <>
              <p className="title-md">No {activeFilter} projects are published yet.</p>
              <p className="copy mt-2">
                More case studies are coming soon as the portfolio expands.
              </p>
            </>
          )}
        </div>
      )}

      <DialogHost>
        {selection ? (
          <ProjectDialog
            key={selection.item.name}
            project={selection.item}
            origin={selection.origin}
            onClose={close}
          />
        ) : null}
      </DialogHost>
    </section>
  );
};

export default Portfolio;
