"use client";

import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import styles from "./about.module.css";

function Word({ word, start, progress }: { word: string; start: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [start, start + 0.2], [0.42, 1]);
  return <m.span style={{ opacity }}>{word} </m.span>;
}

export function Brief({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center 60%"] });
  return (
    <p className={styles.introduction} ref={ref}>
      {words.map((word, index) => (
        <Word key={index} word={word} start={index / words.length * 0.8} progress={scrollYProgress} />
      ))}
    </p>
  );
}
