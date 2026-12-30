import { getProjectLinks } from "@/lib/projects";

const ProjectLinks = ({ project }) => (
  <>
    {project.link ? (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View Live: ${project.name}`}
        className="btn btn-solid"
      >
        View Live
      </a>
    ) : null}
    {getProjectLinks(project.github).map((link, index) => {
      const label = index > 0 ? `GitHub ${index + 1}` : "GitHub";

      return (
        <a
          key={link}
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${project.name}`}
          className="btn btn-quiet"
        >
          {label}
        </a>
      );
    })}
  </>
);

export default ProjectLinks;
