"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { ViewTransition, useEffect, useRef, useState, type ComponentProps } from "react";
import { profile } from "@/entities/developer";
import { ThemeToggle } from "@/features/theme-toggle";
import { useContent } from "@/shared/content/live";
import { DownloadIcon } from "./download-icon";
import styles from "./header.module.css";

function HomeLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} transitionTypes={["to-home"]} />;
}

export function Header({ page = "home" }: { page?: "home" | "projects" }) {
  return (
    <ViewTransition name="site-header">
      <Navigation page={page} />
    </ViewTransition>
  );
}

function Navigation({ page }: { page: "home" | "projects" }) {
  const { home } = useContent();
  const prefix = page === "home" ? "" : "/";
  const links = [
    page === "home" ? ["#work", home.navProjects] : ["/", home.navHome],
    [`${prefix}#about`, home.navAbout],
    [`${prefix}#experience`, home.navExperience],
    ["#contacts", home.navContacts],
  ];
  const LogoLink = page === "home" ? "a" : HomeLink;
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
        <LogoLink className={styles.mark} href={page === "home" ? "#home" : "/"} aria-label={`${home.nameFirstLine} ${home.nameSecondLine}, на главную`} onClick={() => setOpen(false)} />
        <div className={styles.controls}>
          <ThemeToggle />
          <a href={profile.cv} className={styles.download} download onClick={() => setOpen(false)}>
            {home.navCv} <DownloadIcon />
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
          {links.map(([href, text]) => {
            const NavLink = href.startsWith("#") ? "a" : HomeLink;
            return <NavLink key={href} href={href} onClick={() => setOpen(false)}>{text}</NavLink>;
          })}
        </nav>
      </div>
    </header>
  );
}
