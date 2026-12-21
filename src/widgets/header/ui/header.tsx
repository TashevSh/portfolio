"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/entities/developer";
import { ThemeToggle } from "@/features/theme-toggle";
import styles from "./header.module.css";

const links = [
  ["#work", "Проекты"],
  ["#about", "Обо мне"],
  ["#experience", "Опыт"],
  ["#contacts", "Контакты"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = header.current!;
    const updateBar = () => element.toggleAttribute("data-scrolled", window.scrollY > 24);
    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });
    return () => window.removeEventListener("scroll", updateBar);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header ref={header} className={styles.header} data-open={open || undefined}>
      <div className={`frame ${styles.inner}`}>
        <a className={styles.mark} href="#home" aria-label="Tashev Shahzodbek, в начало" onClick={() => setOpen(false)} />
        <div className={styles.controls}>
          <ThemeToggle />
          <a href={profile.cv} className={`shine shine-button ${styles.download}`} download onClick={() => setOpen(false)}>
            Резюме <Download size={16} strokeWidth={1.7} aria-hidden />
          </a>
          <button
            type="button"
            className={styles.menuButton}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-controls="navigation"
            aria-expanded={open}
            ref={menuButton}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
        <nav
          id="navigation"
          aria-label="Навигация по сайту"
          className={styles.nav}
          data-lenis-prevent={open || undefined}
        >
          {links.map(([href, text]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{text}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
