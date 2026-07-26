import logoDark from "../assets/brand/db-logo-dark.png";
import logoLight from "../assets/brand/db-logo.png";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className={`brand-logo${compact ? " brand-logo--compact" : ""}`}>
      <span className="brand-logo__mark" aria-hidden="true">
        <img className="brand-logo__image brand-logo__image--light" src={logoLight} alt="" />
        <img className="brand-logo__image brand-logo__image--dark" src={logoDark} alt="" />
      </span>
      <span className="brand-logo__name">Davor Bazina</span>
    </span>
  );
}
