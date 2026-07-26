import { principles } from "../content/portfolio";
import { SectionHeading } from "./SectionHeading";

export function PrinciplesSection() {
  return (
    <section className="section page-shell" id="how-i-work" aria-labelledby="principles-title">
      <SectionHeading
        number="03"
        title="How I work"
        id="principles-title"
        eyebrow="Working principles"
      />

      <ol className="principles-list">
        {principles.map((principle) => (
          <li className="principle" key={principle.number} data-reveal>
            <span className="principle__number">{principle.number}</span>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
