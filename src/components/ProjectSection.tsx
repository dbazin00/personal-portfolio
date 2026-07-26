import type { Project } from "../content/portfolio";

type ProjectSectionProps = {
  project: Project;
  index: number;
};

export function ProjectSection({ project, index }: ProjectSectionProps) {
  return (
    <article
      className="project-detail"
      id={`project-${project.slug}`}
      data-layout={index % 2 === 1 ? "reverse" : undefined}
      data-reveal
    >
      <header className="project-detail__header">
        <div className="project-detail__meta">
          <span>{project.number}</span>
          <span aria-hidden="true" />
          <time>{project.date}</time>
        </div>
        <h3>{project.title}</h3>
        <p className="project-detail__category">{project.category}</p>
      </header>

      <div className="project-detail__narrative">
        <p className="project-detail__context">{project.context}</p>
        <p>{project.summary}</p>
      </div>

      <div className="project-detail__contributions">
        <p className="label">Contributions</p>
        <ul>
          {project.contributions.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>
      </div>

      <div className="project-detail__technologies">
        <p className="label">Technologies</p>
        <ul>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
