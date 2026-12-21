"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let lenis: Lenis | undefined;

    function syncScroll() {
      lenis?.destroy();
      lenis = motion.matches ? new Lenis({ autoRaf: true, anchors: true }) : undefined;
    }

    syncScroll();
    motion.addEventListener("change", syncScroll);
    return () => {
      motion.removeEventListener("change", syncScroll);
      lenis?.destroy();
    };
  }, []);

  return null;
}
