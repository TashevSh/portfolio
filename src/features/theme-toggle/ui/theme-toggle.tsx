"use client";

import { Moon, Sun } from "lucide-react";
import { useThemeReveal } from "../model/use-theme-reveal";
import "./theme-reveal.css";

export function ThemeToggle() {
  const toggleTheme = useThemeReveal();
  return (
    <button
      type="button"
      className="grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/10"
      onClick={(event) => toggleTheme(event.currentTarget)}
    >
      <span className="dark:hidden">
        <Moon size={21} strokeWidth={1.65} aria-hidden />
        <span className="sr-only">Включить тёмную тему</span>
      </span>
      <span className="hidden dark:block">
        <Sun size={22} strokeWidth={1.65} aria-hidden />
        <span className="sr-only">Включить светлую тему</span>
      </span>
    </button>
  );
}
