import { projects } from "../content/portfolio";
import { ProjectIndex } from "./ProjectIndex";
import { ProjectSection } from "./ProjectSection";
import { SectionHeading } from "./SectionHeading";

export function SelectedWork() {
  return (
    <section className="section work-section page-shell" id="work" aria-labelledby="work-title">
      <SectionHeading number="01" title="Selected work" id="work-title" />
      <ProjectIndex />
      <div className="project-details">
        {projects.map((project, index) => (
          <ProjectSection project={project} index={index} key={project.slug} />
        ))}
      </div>
    </section>
  );
}
