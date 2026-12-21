import type { CSSProperties } from "react";
import {
  siCss, siGit, siHtml5, siJavascript, siMongodb, siNextdotjs,
  siNodedotjs, siNuxt, siPinia, siPostgresql, siReact, siReactquery,
  siTailwindcss, siTypescript, siVuedotjs,
} from "simple-icons";
import { BrandIcon } from "@/shared/ui/brand-icon";
import styles from "./tech-stack.module.css";

const tools = [
  siReact, siNextdotjs, siTypescript, siNodedotjs,
  siVuedotjs, siNuxt, siTailwindcss, siGit,
  { slug: "docker", title: "Docker", hex: "6172FF", icon: <span className={styles.docker} aria-hidden /> },
  siJavascript,
  { ...siHtml5, title: "HTML" },
  siCss,
  { slug: "zustand", title: "Zustand", hex: "C28B60", icon: <span className={styles.zustand} aria-hidden /> },
  siPinia,
  { ...siReactquery, title: "TanStack Query" },
  { slug: "express", title: "Express.js", hex: "0A0A0A", icon: <span className={styles.express} aria-hidden /> },
  siPostgresql,
  siMongodb,
];

export function TechStack() {
  return (
    <div className={styles.stack}>
      <h3 id="stack-title">Мой стек</h3>
      <div className={styles.scroll}>
        <ul aria-labelledby="stack-title" className={styles.tools}>
          {tools.map((tool) => (
            <li
              key={tool.slug}
              data-brand={tool.slug}
              style={{ "--brand": `#${tool.hex}` } as CSSProperties}
            >
              {"path" in tool ? <BrandIcon icon={tool} size={32} /> : tool.icon}
              {tool.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
