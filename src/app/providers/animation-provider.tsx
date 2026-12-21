"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { ReactNode } from "react";
import { useShine } from "./use-shine";

export function AnimationProvider({ children }: { children: ReactNode }) {
  useShine();

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.2, 0.75, 0.2, 1] }}>
      <LazyMotion features={domAnimation} strict>{children}</LazyMotion>
    </MotionConfig>
  );
}
