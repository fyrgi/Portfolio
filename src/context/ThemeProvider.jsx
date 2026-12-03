import { useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./ThemeContext.jsx";

const themeStorageKey = "portfolio-theme";

function getSavedTheme() {
  const savedTheme = window.localStorage.getItem(themeStorageKey);
  return savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
}

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeProvider({ children }) {
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const [themeOverride, setThemeOverride] = useState(getSavedTheme);
  const theme = themeOverride ?? systemTheme;

  useEffect(() => {
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event) => {
      setSystemTheme(event.matches ? "dark" : "light");
    };

    colorScheme.addEventListener("change", handleChange);
    return () => colorScheme.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (themeOverride) {
      document.documentElement.dataset.theme = themeOverride;
      window.localStorage.setItem(themeStorageKey, themeOverride);
    } else {
      delete document.documentElement.dataset.theme;
      window.localStorage.removeItem(themeStorageKey);
    }
  }, [themeOverride]);

  const value = useMemo(
    () => ({ theme, setTheme: setThemeOverride }),
    [theme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
