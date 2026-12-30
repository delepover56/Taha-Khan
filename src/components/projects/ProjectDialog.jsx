import { DialogPanel } from "@/components/dialog/Dialog";
import ProjectLinks from "@/components/projects/ProjectLinks";
import TechIcons from "@/components/projects/TechIcons";
import { projectImage } from "@/lib/projects";

const ProjectDialog = ({ project, origin, onClose }) => (
  <DialogPanel
    origin={origin}
    onClose={onClose}
    closeLabel={`Close ${project.name} project details`}
    aria-labelledby="project-dialog-title"
  >
    <img
      {...projectImage(project)}
      alt={project.alt}
      sizes="(min-width: 768px) 704px, 94vw"
      className="aspect-[16/10] w-full object-cover object-top"
    />
    <div className="p-5 md:p-8">
      <h2 id="project-dialog-title" className="title-lg">
        {project.name}
      </h2>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-medium text-cyan">
          <span aria-hidden="true" className="size-2 rounded-full bg-cyan" />
          {project.status}, {project.category}
        </p>
        <TechIcons icons={project.tech} />
      </div>
      <p className="copy mt-4">{project.description}</p>

      <h3 className="title-md mt-6">Tech stack</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {(project.stack ?? []).map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-3">
        <ProjectLinks project={project} />
      </div>
    </div>
  </DialogPanel>
);

export default ProjectDialog;
