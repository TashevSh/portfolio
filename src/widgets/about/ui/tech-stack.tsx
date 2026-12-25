import type { CSSProperties } from "react";
import { BrandIcon } from "@/shared/ui/brand-icon";
import { technologies } from "../model/technologies";
import { PythonIcon } from "./python-icon";
import styles from "./tech-stack.module.css";

function TechnologyIcon({ tool }: { tool: (typeof technologies)[number] }) {
  if (tool.slug === "python") return <PythonIcon />;
  if ("path" in tool) return <BrandIcon icon={tool} size={32} />;
  return <span className={styles[tool.slug]} aria-hidden />;
}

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
              <a
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                data-brand={tool.slug}
                style={{ "--brand": `#${tool.hex}` } as CSSProperties}
              >
                <TechnologyIcon tool={tool} />
                {tool.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
