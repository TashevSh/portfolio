import { Pause, Play } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { technologies } from "@/shared/lib/technologies";
import { TechnologyLink } from "@/shared/ui/technology-link";
import styles from "./tech-stack.module.css";

export function TechStack({ title }: { title: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.stack}>
      <div className={styles.heading} data-enter="heading">
        <h3 id="stack-title">{title}</h3>
        <button
          type="button"
          className={styles.toggle}
          aria-label={paused ? "Продолжить прокрутку технологий" : "Приостановить прокрутку технологий"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
        </button>
      </div>
      <div className={styles.viewport}>
        <ul aria-labelledby="stack-title" className={styles.tools} data-paused={paused || undefined}>
          {technologies.map((tool, index) => (
            <li
              key={tool.slug}
              data-enter="content"
              style={{ "--column": index % 10 } as CSSProperties}
            >
              <TechnologyLink tool={tool} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
