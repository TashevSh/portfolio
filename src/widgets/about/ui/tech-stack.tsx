import type { CSSProperties } from "react";
import { BrandIcon } from "@/shared/ui/brand-icon";
import { technologies } from "../model/technologies";
import styles from "./tech-stack.module.css";

export function TechStack() {
  return (
    <div className={styles.stack}>
      <h3 id="stack-title">Мой стек</h3>
      <div className={styles.scroll}>
        <ul aria-labelledby="stack-title" className={styles.tools}>
          {technologies.map((tool) => (
            <li key={tool.slug}>
              <a
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                data-brand={tool.slug}
                style={{ "--brand": `#${tool.hex}` } as CSSProperties}
              >
                {"path" in tool ? <BrandIcon icon={tool} size={32} /> : <span className={styles[tool.slug]} aria-hidden />}
                {tool.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
