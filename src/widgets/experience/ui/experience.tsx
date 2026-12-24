import { ArrowDownToLine } from "lucide-react";
import { profile } from "@/entities/developer";
import { records } from "../model/records";
import styles from "./experience.module.css";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className={`frame section-block ${styles.experience}`}>
      <div>
        <h2 id="experience-title" className="section-title">Опыт и<br /> образование</h2>
        <a className={styles.resume} href={profile.cv} download>
          Скачать резюме <ArrowDownToLine size={18} strokeWidth={1.65} aria-hidden />
        </a>
      </div>
      <ol>
        {records.map(({ organization, period, position, highlights, info }) => (
          <li key={organization} className={styles.entry}>
            <p className={styles.when}>{period}</p>
            <h3>{organization}</h3>
            <p className={styles.position} lang="en">{position}</p>
            {highlights && (
              <ul className={`${styles.description} ${styles.highlights}`}>
                {highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {info && <p className={styles.description}>{info}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
