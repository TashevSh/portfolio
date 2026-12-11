"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

export function FolderSheet() {
  const reduceMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-7 h-20 origin-bottom-left rounded-xl border border-[#dcd9e9] bg-white motion-reduce:transform-none! sm:inset-x-8"
        initial={{ rotate: 0, y: 0 }}
        animate={{ rotate: reduceMotion ? 0 : -2, y: reduceMotion ? 0 : -3 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
    </LazyMotion>
  );
}
