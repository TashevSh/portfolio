import { ArrowUpRight } from "lucide-react";
import type { Project } from "../model/projects";

export function ProjectLinks({ project, className }: { project: Project; className: string }) {
  if (!project.links?.length) return null;

  return (
    <div className={className}>
      {project.links.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${label} — ${project.title}`}
        >
          {label} <ArrowUpRight size="1.2em" aria-hidden />
        </a>
      ))}
    </div>
  );
}
