import portraitAvif720 from "../assets/images/davor-bazina-profile-720.avif";
import portraitAvif1200 from "../assets/images/davor-bazina-profile-1200.avif";
import portraitFallback from "../assets/images/davor-bazina-profile-1200.jpg";
import portraitWebp720 from "../assets/images/davor-bazina-profile-720.webp";
import portraitWebp1200 from "../assets/images/davor-bazina-profile-1200.webp";

export function ProfilePortrait() {
  return (
    <figure className="portrait" data-reveal>
      <div className="portrait__frame">
        <picture>
          <source
            type="image/avif"
            srcSet={`${portraitAvif720} 720w, ${portraitAvif1200} 1200w`}
            sizes="(max-width: 720px) 100vw, 34vw"
          />
          <source
            type="image/webp"
            srcSet={`${portraitWebp720} 720w, ${portraitWebp1200} 1200w`}
            sizes="(max-width: 720px) 100vw, 34vw"
          />
          <img
            src={portraitFallback}
            alt="Portrait of Davor Bazina"
            width="1200"
            height="1800"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <figcaption>
        <span>Portrait / 2026</span>
        <span>Croatia</span>
      </figcaption>
    </figure>
  );
}
