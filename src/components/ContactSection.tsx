import { SocialLinks } from "./SocialLinks";

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-section__inner page-shell" data-reveal>
        <p className="contact-section__eyebrow">
          <span>06</span>
          <span aria-hidden="true">—</span>
          Connect on LinkedIn
        </p>
        <h2 id="contact-title">Let’s build something useful.</h2>
        <p className="contact-section__supporting">
          I’m open to remote full-stack engineering roles, product teams, and selected freelance
          collaborations.
        </p>
        <SocialLinks className="contact-section__links" />
      </div>
    </section>
  );
}
