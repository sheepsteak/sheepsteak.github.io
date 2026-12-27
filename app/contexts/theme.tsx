import { createContext, useContext, useEffect, useState } from "react";

export type ThemePreference = "system" | "light" | "dark";

interface ThemeContextValue {
  dark: boolean;
  preference: ThemePreference;
  chooseTheme: (value: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const themeStorageKey = "sheepsteak-theme";

function readThemePreference(): ThemePreference {
  try {
    const value = window.localStorage.getItem(themeStorageKey);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

export function useSiteTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) {
    throw new Error("useSiteTheme must be used inside ThemeProvider.");
  }
  return theme;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>("system");
  const [systemDark, setSystemDark] = useState(false);
  const dark = preference === "dark" || (preference === "system" && systemDark);

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = () => setSystemDark(query.matches);
    setPreference(readThemePreference());
    updateSystemTheme();
    query.addEventListener("change", updateSystemTheme);
    return () => query.removeEventListener("change", updateSystemTheme);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const lightStyles = document.getElementById(
      "highlight-light",
    ) as HTMLLinkElement | null;
    const darkStyles = document.getElementById(
      "highlight-dark",
    ) as HTMLLinkElement | null;
    if (lightStyles) lightStyles.media = dark ? "not all" : "all";
    if (darkStyles) darkStyles.media = dark ? "all" : "not all";

    return () => {
      delete document.documentElement.dataset.theme;
      if (lightStyles) lightStyles.media = "all";
      if (darkStyles) darkStyles.media = "not all";
    };
  }, [dark]);

  function chooseTheme(value: ThemePreference) {
    try {
      window.localStorage.setItem(themeStorageKey, value);
    } catch {
      // Keep the current choice for this visit if storage is unavailable.
    }
    setPreference(value);
  }

  return (
    <ThemeContext.Provider value={{ dark, preference, chooseTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
