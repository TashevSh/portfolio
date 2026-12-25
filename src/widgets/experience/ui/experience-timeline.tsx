import { records } from "../model/records";
import styles from "./experience-timeline.module.css";
import { TimelineTrack } from "./timeline-track";

export function ExperienceTimeline() {
  return (
    <TimelineTrack>
      {records.map(({ organization, period, position, highlights, info }) => (
        <li key={organization} className={styles.entry}>
          <p className={styles.when}>
            <span className={styles.pulse} aria-hidden />
            {period}
          </p>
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
    </TimelineTrack>
  );
}
