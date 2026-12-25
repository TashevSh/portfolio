"use client";

import { ReactLenis } from "lenis/react";
import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const motion = window.matchMedia(motionQuery);
  motion.addEventListener("change", onChange);
  return () => motion.removeEventListener("change", onChange);
}

export function SmoothScroll() {
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(motionQuery).matches, () => false);
  return enabled ? <ReactLenis root options={{ autoRaf: true, anchors: true, stopInertiaOnNavigate: true }} /> : null;
}
