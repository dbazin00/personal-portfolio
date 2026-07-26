import { useCallback, useEffect, useRef, useState } from "react";
import { navItems } from "../content/portfolio";
import { BrandLogo } from "./BrandLogo";
import { MobileNavigation } from "./MobileNavigation";
import { ThemeToggle } from "./ThemeToggle";

function useActiveSection() {
  const [activeSection, setActiveSection] = useState(navItems[0]?.sectionId ?? "work");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.sectionId))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-24% 0px -62% 0px",
        threshold: [0.01, 0.15, 0.4],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}

export function Header() {
  const activeSection = useActiveSection();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 901px)");
    const handleDesktop = () => {
      if (media.matches) {
        setIsOpen(false);
      }
    };

    media.addEventListener("change", handleDesktop);
    return () => media.removeEventListener("change", handleDesktop);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  const toggleMenu = () => setIsOpen((current) => !current);

  return (
    <header
      className={`site-header${isScrolled ? " site-header--scrolled" : ""}${
        isOpen ? " site-header--menu-open" : ""
      }`}
    >
      <div className="site-header__inner page-shell">
        <a className="site-header__brand" href="#top" aria-label="Davor Bazina, home">
          <BrandLogo compact />
        </a>

        <nav className="desktop-navigation" aria-label="Primary navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.sectionId}>
                <a
                  href={`#${item.sectionId}`}
                  aria-current={activeSection === item.sectionId ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <div className="site-header__desktop-theme">
            <ThemeToggle />
          </div>
          <button
            className="menu-toggle"
            type="button"
            ref={menuButtonRef}
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className="menu-toggle__icon" aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileNavigation activeSection={activeSection} isOpen={isOpen} onClose={closeMenu} />
    </header>
  );
}
