import type { CSSProperties } from "react";
import type { technologies } from "@/shared/lib/technologies";
import { BrandIcon } from "./brand-icon";
import { PythonIcon } from "./python-icon";
import styles from "./technology-link.module.css";

type Technology = (typeof technologies)[number];

function TechnologyIcon({ tool }: { tool: Technology }) {
  if (tool.slug === "python") return <PythonIcon />;
  if ("path" in tool) return <BrandIcon icon={tool} size={32} />;
  return <span className={styles[tool.slug]} aria-hidden />;
}

export function TechnologyLink({ tool }: { tool: Technology }) {
  return (
    <a
      href={tool.href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.link}
      data-brand={tool.slug}
      style={{ "--brand": `#${tool.hex}` } as CSSProperties}
    >
      <TechnologyIcon tool={tool} />
      {tool.title}
    </a>
  );
}
