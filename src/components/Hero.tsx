import { linkedInUrl } from "../content/portfolio";
import { ProfilePortrait } from "./ProfilePortrait";
import { SocialLinks } from "./SocialLinks";

export function Hero() {
  return (
    <section className="hero page-shell" id="top" aria-labelledby="hero-title">
      <div className="hero__role" data-reveal>
        <span>Full-Stack Software Engineer</span>
        <span aria-hidden="true" />
      </div>

      <div className="hero__grid">
        <div>
          <h1 id="hero-title" data-reveal>
            <span>Davor</span>
            <span>Bazina</span>
          </h1>

          <p className="hero__statement" data-reveal>
            I build reliable web products across frontend, backend, integrations, and production.
          </p>

          <p className="hero__supporting" data-reveal>
            Full-stack software engineer with 5 years of professional experience building and
            maintaining products in life sciences and workforce management, including a platform
            used by more than 200 organizations.
          </p>

          <p className="hero__technology" data-reveal>
            React <span>·</span> TypeScript <span>·</span> Node.js <span>·</span> Grails{" "}
            <span>·</span> SQL <span>·</span> PostgreSQL
          </p>

          <div className="hero__actions" data-reveal>
            <a className="button button--primary" href="#work">
              View selected work
              <span aria-hidden="true">↘</span>
            </a>
            <a
              className="button button--secondary"
              href={linkedInUrl}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div className="hero__footer" data-reveal>
            <p>Croatia · Open to remote roles across Europe</p>
            <SocialLinks />
          </div>
        </div>

        <ProfilePortrait />
      </div>
    </section>
  );
}
