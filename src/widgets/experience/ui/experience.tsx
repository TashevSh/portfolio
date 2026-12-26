"use client";

import { ArrowDownToLine } from "lucide-react";
import { profile } from "@/entities/developer";
import { useContent } from "@/shared/content/live";
import styles from "./experience.module.css";
import { ExperienceTimeline } from "./experience-timeline";

export function Experience() {
  const { home } = useContent();

  return (
    <section id="experience" aria-labelledby="experience-title" className={`frame section-block ${styles.experience}`}>
      <div className={styles.intro}>
        <h2 id="experience-title" className="section-title" data-enter="heading">
          {home.experienceFirstLine}<br /> {home.experienceSecondLine}
        </h2>
        <a className={styles.resume} href={profile.cv} download data-enter="content">
          {home.downloadCv} <ArrowDownToLine size={18} strokeWidth={1.65} aria-hidden />
        </a>
      </div>
      <ExperienceTimeline records={home.records} />
    </section>
  );
}
