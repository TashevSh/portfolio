"use client";

import { useEffect } from "react";
import { revealOnScroll } from "@/shared/lib/reveal-on-scroll";
import "./page-reveals.css";

export function PageReveals() {
  useEffect(() => {
    // The sections render on the server. Observe their content without extra wrappers.
    const cleanups = Array.from(document.querySelectorAll<HTMLElement>("[data-enter]"), revealOnScroll);
    return () => cleanups.forEach((cleanup) => cleanup?.());
  }, []);

  return null;
}
