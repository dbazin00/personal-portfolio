import { projects } from "../content/portfolio";

export function ProjectIndex() {
  return (
    <div className="project-index" aria-label="Project index" data-reveal>
      {projects.map((project) => (
        <a
          className="project-index__row"
          href={`#project-${project.slug}`}
          key={project.slug}
          aria-label={`View ${project.title} project details`}
        >
          <span className="project-index__number">{project.number}</span>
          <span className="project-index__identity">
            <strong>{project.title}</strong>
            <span>{project.category}</span>
          </span>
          <span className="project-index__date">{project.date}</span>
          <span className="project-index__arrow" aria-hidden="true">
            ↘
          </span>
        </a>
      ))}
    </div>
  );
}
