import type { CSSProperties } from "react";
import { technologies } from "@/shared/lib/technologies";
import { TechnologyLink } from "@/shared/ui/technology-link";
import styles from "./tech-stack.module.css";

export function TechStack() {
  return (
    <div className={styles.stack}>
      <h3 id="stack-title" data-enter="heading">Мой стек</h3>
      <div className={styles.scroll}>
        <ul aria-labelledby="stack-title" className={styles.tools}>
          {technologies.map((tool, index) => (
            <li
              key={tool.slug}
              data-enter="content"
              style={{ "--enter-delay": `${(index % 10) * 24}ms` } as CSSProperties}
            >
              <TechnologyLink tool={tool} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
