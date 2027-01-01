"use client";

import React, { useEffect, useState } from "react";
import { MaterialIcon } from "../atoms/MaterialIcon";

const DARK_THEME = "dark";
const LIGHT_THEME = "light";

export const DarkModeToggle = () => {
  const [theme, setTheme] = useState(DARK_THEME);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === LIGHT_THEME) {
      setTheme(LIGHT_THEME);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === DARK_THEME);
    document.body.classList.remove(DARK_THEME, LIGHT_THEME);
    document.body.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const isDark = theme === DARK_THEME;

  return (
    <button
      type="button"
      id="darkMode"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? LIGHT_THEME : DARK_THEME)}
      className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-light-outline bg-light-surface text-light-on-surface transition hover:border-rosso-corsa/60 active:scale-95 dark:border-dark-outline dark:bg-dark-surface dark:text-dark-primary"
    >
      <MaterialIcon name={isDark ? "light_mode" : "dark_mode"} size={18} />
    </button>
  );
};
