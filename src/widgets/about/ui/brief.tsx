"use client";

import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import styles from "./about.module.css";

const text = "Я Шахзод, фуллстек-разработчик. Делаю сайты, веб-сервисы и приложения для Smart\u00a0TV.";
const words = text.split(" ");

function Word({ word, index, progress }: { word: string; index: number; progress: MotionValue<number> }) {
  const start = index / words.length * 0.8;
  const opacity = useTransform(progress, [start, start + 0.2], [0.42, 1]);
  return <m.span style={{ opacity }}>{word} </m.span>;
}

export function Brief() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center 60%"] });
  return (
    <p className={styles.introduction} ref={ref}>
      {words.map((word, index) => (
        <Word key={index} word={word} index={index} progress={scrollYProgress} />
      ))}
    </p>
  );
}
