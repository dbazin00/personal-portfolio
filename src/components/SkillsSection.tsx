import { skillGroups } from "../content/portfolio";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection() {
  return (
    <section className="section page-shell" id="skills" aria-labelledby="skills-title">
      <SectionHeading number="04" title="Skills" id="skills-title" />

      <dl className="skills-list">
        {skillGroups.map((group) => (
          <div className="skills-row" key={group.label} data-reveal>
            <span className="skills-row__number" aria-hidden="true">
              {group.number}
            </span>
            <dt>{group.label}</dt>
            <dd>
              {group.skills.map((skill, index) => (
                <span key={skill}>
                  {skill}
                  {index < group.skills.length - 1 ? (
                    <span className="skills-row__separator" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
