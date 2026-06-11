import * as React from "react";

type Theme = "dark" | "light" | "system";

interface ThemeProviderProps {
  children: React.ReactNode;
  /** Initial theme used before any stored preference is read. */
  defaultTheme?: Theme;
  /** `localStorage` key used to persist the chosen theme. */
  storageKey?: string;
  /** Element on which the `light`/`dark` class is toggled. Defaults to `<html>`. */
  attributeElement?: () => HTMLElement;
}

interface ThemeProviderState {
  theme: Theme;
  /** The resolved theme (`system` mapped to the OS preference). */
  resolvedTheme: "dark" | "light";
  setTheme: (theme: Theme) => void;
}

const ThemeProviderContext = React.createContext<ThemeProviderState | null>(
  null
);

function getSystemTheme(): "dark" | "light" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * A small, dependency-free theme provider. Toggles the `dark` class on the
 * document root (matching the Lumen UI / Tailwind `darkMode: "class"` setup)
 * and persists the choice to `localStorage`.
 */
function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "lumen-ui-theme",
  attributeElement,
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(() => {
    if (typeof window === "undefined") return defaultTheme;
    return (
      (window.localStorage.getItem(storageKey) as Theme | null) ?? defaultTheme
    );
  });

  const [resolvedTheme, setResolvedTheme] = React.useState<"dark" | "light">(
    () => (theme === "system" ? getSystemTheme() : theme)
  );

  const getRoot = React.useCallback(
    () => attributeElement?.() ?? window.document.documentElement,
    [attributeElement]
  );

  React.useEffect(() => {
    const root = getRoot();
    const applied = theme === "system" ? getSystemTheme() : theme;

    root.classList.remove("light", "dark");
    root.classList.add(applied);
    setResolvedTheme(applied);
  }, [theme, getRoot]);

  // Keep `system` in sync with OS-level changes.
  React.useEffect(() => {
    if (theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      const applied = getSystemTheme();
      const root = getRoot();
      root.classList.remove("light", "dark");
      root.classList.add(applied);
      setResolvedTheme(applied);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [theme, getRoot]);

  const value = React.useMemo<ThemeProviderState>(
    () => ({
      theme,
      resolvedTheme,
      setTheme: (next: Theme) => {
        if (typeof window !== "undefined") {
          window.localStorage.setItem(storageKey, next);
        }
        setThemeState(next);
      },
    }),
    [theme, resolvedTheme, storageKey]
  );

  return (
    <ThemeProviderContext.Provider value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

function useTheme(): ThemeProviderState {
  const context = React.useContext(ThemeProviderContext);
  if (!context) {
    throw new Error("useTheme must be used within a <ThemeProvider>");
  }
  return context;
}

export { ThemeProvider, useTheme, type Theme };
