import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section className="section page-shell" id="about" aria-labelledby="about-title">
      <SectionHeading number="05" title="About" id="about-title" />

      <div className="about-layout">
        <div className="about-copy" data-reveal>
          <p>I’m a full-stack software engineer based in Croatia.</p>
          <p>
            My background spans regulated life-sciences software, internal product development, and
            workforce-management products. I have worked across user interfaces, business logic,
            APIs, integrations, databases, authentication, deployment, documentation, and production
            support.
          </p>
          <p>
            I prefer environments where engineers take ownership of features and outcomes,
            collaborate with both technical and non-technical stakeholders, and contribute to
            practical technical decisions.
          </p>
        </div>

        <dl className="about-metadata" data-reveal>
          <div>
            <dt>Location</dt>
            <dd>Croatia</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>Open to remote roles across Europe</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>
              Croatian — Native
              <br />
              English — Full professional proficiency
            </dd>
          </div>
          <div>
            <dt>Experience</dt>
            <dd>5 years of professional experience</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
