"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import styles from "./hero.module.css";

export function HeroIntro({ children }: { children: ReactNode }) {
  return (
    <m.div
      className={styles.intro}
      initial="enter"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.11 } } }}
    >
      <h1 className={styles.name}>
        {["Tashev", "Shahzodbek"].map((line) => (
          <span key={line} className={styles.line}>
            <m.span
              className="metal block w-fit"
              variants={{ enter: { y: "105%" }, visible: { y: 0 } }}
              transition={{ duration: 0.86, ease: [0.18, 0.84, 0.25, 1] }}
            >
              {line}
            </m.span>
          </span>
        ))}
      </h1>
      <m.div
        variants={{ enter: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.64, delay: 0.24 }}
      >
        {children}
      </m.div>
    </m.div>
  );
}
