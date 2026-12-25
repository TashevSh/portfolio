import { ArrowDownToLine } from "lucide-react";
import { profile } from "@/entities/developer";
import styles from "./experience.module.css";
import { ExperienceTimeline } from "./experience-timeline";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className={`frame section-block ${styles.experience}`}>
      <div className={styles.intro}>
        <h2 id="experience-title" className="section-title" data-enter="heading">Опыт и<br /> образование</h2>
        <a className={styles.resume} href={profile.cv} download data-enter="content">
          Скачать резюме <ArrowDownToLine size={18} strokeWidth={1.65} aria-hidden />
        </a>
      </div>
      <ExperienceTimeline />
    </section>
  );
}
