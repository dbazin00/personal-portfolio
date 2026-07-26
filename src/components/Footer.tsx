import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner page-shell">
        <a href="#top" aria-label="Back to the top">
          <BrandLogo />
        </a>
        <p>Full-Stack Software Engineer · Croatia</p>
        <p>© 2026 Davor Bazina</p>
      </div>
    </footer>
  );
}
