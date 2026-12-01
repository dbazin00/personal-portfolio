import { personalProjects } from "../content/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  return (
    <section
      className="section projects-section page-shell"
      id="projects"
      aria-labelledby="projects-title"
    >
      <SectionHeading number="05" title="Projects" id="projects-title" eyebrow="Personal work" />
      <ul className="personal-projects">
        {personalProjects.map((project) => (
          <li className="personal-project" key={project.title} data-reveal>
            <p className="label">{project.category}</p>
            <h3>
              {project.title}
              <img
                className="personal-project__logo"
                data-variant={project.darkLogo ? "light" : undefined}
                src={project.logo}
                alt=""
                width={40}
                height={40}
                loading="lazy"
              />
              {project.darkLogo && (
                <img
                  className="personal-project__logo"
                  data-variant="dark"
                  src={project.darkLogo}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                />
              )}
            </h3>
            <p className="personal-project__description">{project.description}</p>
            <p className="personal-project__technologies">{project.technologies.join(" · ")}</p>
            <a className="personal-project__link" href={project.href}>
              <span className="personal-project__link-label">Visit {project.title}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
