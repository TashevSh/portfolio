"use client";

import { useEffect } from "react";
import { revealOnScroll } from "@/shared/lib/reveal-on-scroll";
import "./home-reveals.css";

export function HomeReveals() {
  useEffect(() => {
    // The sections render on the server. Observe their content without extra wrappers.
    const cleanups = Array.from(document.querySelectorAll<HTMLElement>("[data-enter]"), revealOnScroll);
    return () => cleanups.forEach((cleanup) => cleanup?.());
  }, []);

  return null;
}
