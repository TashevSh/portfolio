import type { home } from "@/shared/content/home";
import styles from "./experience-timeline.module.css";
import { TimelineTrack } from "./timeline-track";

export function ExperienceTimeline({ records }: { records: typeof home.records }) {
  if (!records.length) return null;

  return (
    <TimelineTrack>
      {records.map(({ organization, period, position, highlights, info }, index) => (
        <li key={index} className={styles.entry}>
          <p className={styles.when}>
            <span className={styles.pulse} aria-hidden />
            {period}
          </p>
          <h3 data-enter="heading">{organization}</h3>
          <p className={styles.position} lang="en" data-enter="content">{position}</p>
          {!!highlights?.length && (
            <ul className={`${styles.description} ${styles.highlights}`}>
              {highlights.map((item, itemIndex) => <li key={itemIndex} data-enter="content">{item}</li>)}
            </ul>
          )}
          {info && <p className={styles.description} data-enter="content">{info}</p>}
        </li>
      ))}
    </TimelineTrack>
  );
}
