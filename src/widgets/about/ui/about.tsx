"use client";

import { useContent } from "@/shared/content/live";
import { Brief } from "./brief";
import { TechStack } from "./tech-stack";
import styles from "./about.module.css";

export function About() {
  const { home } = useContent();

  return (
    <section id="about" className="frame section-block pb-0" aria-labelledby="about-title">
      <div className={styles.bio}>
        <h2 id="about-title" className="section-title" data-enter="heading">{home.aboutTitle}</h2>
        <div>
          <Brief text={home.brief} />
          <p className={styles.description} data-enter="content">{home.about}</p>
        </div>
      </div>
      <TechStack title={home.stackTitle} />
    </section>
  );
}
