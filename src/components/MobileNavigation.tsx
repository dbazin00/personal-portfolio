import { useEffect, useRef } from "react";
import { navItems } from "../content/portfolio";
import { ThemeToggle } from "./ThemeToggle";

type MobileNavigationProps = {
  activeSection: string;
  isOpen: boolean;
  onClose: () => void;
};

export function MobileNavigation({ activeSection, isOpen, onClose }: MobileNavigationProps) {
  const navigationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    document.body.dataset.menuOpen = "true";
    navigationRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const header = navigationRef.current?.closest("header");
      const focusableElements = Array.from(
        header?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      const firstElement = focusableElements[0];
      const lastElement = focusableElements.at(-1);

      if (!firstElement || !lastElement) {
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      delete document.body.dataset.menuOpen;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="mobile-navigation" id="mobile-navigation" ref={navigationRef}>
      <nav aria-label="Mobile navigation">
        <ul className="mobile-navigation__list">
          {navItems.map((item, index) => (
            <li key={item.sectionId}>
              <a
                href={`#${item.sectionId}`}
                onClick={onClose}
                aria-current={activeSection === item.sectionId ? "location" : undefined}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mobile-navigation__footer">
        <span>Theme</span>
        <ThemeToggle />
      </div>
    </div>
  );
}
