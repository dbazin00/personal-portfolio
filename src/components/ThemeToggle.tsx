import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const storageKey = "davor-bazina-portfolio-theme";

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getStoredTheme(): Theme | null {
  try {
    const storedTheme = localStorage.getItem(storageKey);
    return storedTheme === "light" || storedTheme === "dark" ? storedTheme : null;
  } catch {
    return null;
  }
}

function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The selected theme still applies for this page when storage is unavailable.
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getTheme);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemTheme = () => {
      if (getStoredTheme()) {
        return;
      }

      const nextTheme: Theme = media.matches ? "dark" : "light";
      root.dataset.theme = nextTheme;
      root.style.colorScheme = nextTheme;
    };

    const handleStoredTheme = (event: StorageEvent) => {
      if (event.key !== storageKey) {
        return;
      }

      const nextTheme = getStoredTheme() ?? (media.matches ? "dark" : "light");
      root.dataset.theme = nextTheme;
      root.style.colorScheme = nextTheme;
    };

    const observer = new MutationObserver(() => setTheme(getTheme()));
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    media.addEventListener("change", handleSystemTheme);
    window.addEventListener("storage", handleStoredTheme);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", handleSystemTheme);
      window.removeEventListener("storage", handleStoredTheme);
    };
  }, []);

  const handleToggle = () => {
    const nextTheme: Theme = getTheme() === "light" ? "dark" : "light";
    const root = document.documentElement;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("is-theme-changing");
      window.setTimeout(() => root.classList.remove("is-theme-changing"), 260);
    }

    root.dataset.theme = nextTheme;
    root.style.colorScheme = nextTheme;
    storeTheme(nextTheme);
  };

  const targetTheme = theme === "light" ? "dark" : "light";

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={handleToggle}
      aria-pressed={theme === "dark"}
      aria-label={`${theme} theme active. Switch to ${targetTheme} theme`}
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <span className="theme-toggle__indicator" />
        <span className="theme-toggle__icon theme-toggle__icon--light">☀</span>
        <span className="theme-toggle__icon theme-toggle__icon--dark">☾</span>
      </span>
    </button>
  );
}
