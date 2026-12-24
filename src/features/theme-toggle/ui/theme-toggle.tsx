"use client";

import { useThemeReveal } from "../model/use-theme-reveal";
import { ThemeIcon } from "./theme-icon";
import "./theme-reveal.css";

export function ThemeToggle() {
  const toggleTheme = useThemeReveal();
  return (
    <button
      type="button"
      className="grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/10"
      onClick={(event) => toggleTheme(event.currentTarget)}
    >
      <ThemeIcon />
      <span className="sr-only dark:hidden">Включить тёмную тему</span>
      <span className="sr-only hidden dark:block">Включить светлую тему</span>
    </button>
  );
}
