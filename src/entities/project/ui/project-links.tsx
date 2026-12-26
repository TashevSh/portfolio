"use client";

import { ArrowUpRight } from "lucide-react";
import { useContent } from "@/shared/content/live";
import type { Project } from "../model/projects";

type ProjectLinksProps = {
  project: Project;
  className: string;
  buttons?: boolean;
};

export function ProjectLinks({ project, className, buttons }: ProjectLinksProps) {
  const { home } = useContent();
  if (!project.links?.length) return null;

  return (
    <div className={className}>
      {project.links.map(({ href, label, buttonLabel }) => {
        const text = buttons ? buttonLabel || home.visitSite : label;
        return (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${text} — ${project.title}`}
          >
            {text} <ArrowUpRight size="1.2em" aria-hidden />
          </a>
        );
      })}
    </div>
  );
}
