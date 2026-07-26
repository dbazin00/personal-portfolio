import { experience } from "../content/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ExperienceTimeline() {
  return (
    <section className="section page-shell" id="experience" aria-labelledby="experience-title">
      <SectionHeading number="02" title="Experience" id="experience-title" />

      <ol className="experience-list">
        {experience.map((item) => (
          <li className="experience-item" key={`${item.company}-${item.date}`} data-reveal>
            <div className="experience-item__date">
              <time>{item.date}</time>
              {item.current ? <span>Current</span> : null}
            </div>
            <div
              className="experience-item__marker"
              data-current={item.current ? "true" : undefined}
              aria-hidden="true"
            />
            <div className="experience-item__role">
              <h3>{item.company}</h3>
              <p>{item.role}</p>
            </div>
            <p className="experience-item__summary">{item.summary}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
