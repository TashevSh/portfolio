import { ArrowRight, Maximize2 } from "lucide-react";
import Link from "next/link";
import { ProjectDialog, ProjectImage, ProjectLinks, type Project } from "@/entities/project";
import { revealOnScroll } from "@/shared/lib/reveal-on-scroll";
import styles from "./project-catalog.module.css";

type ProjectRowProps = { project: Project; label: string; eager: boolean };

export function ProjectRow({ project, label, eager }: ProjectRowProps) {
  const href = `/projects/${project.id}`;

  return (
    <article className={styles.row} id={`card-${project.id}`}>
      <div className={styles.identity} ref={revealOnScroll}>
        <Link className={styles.details} href={href} transitionTypes={["to-projects"]}>
          <h2>{project.title}</h2>
          <p>{project.category}</p>
          <span>{label} <ArrowRight size={17} aria-hidden /></span>
        </Link>
      </div>
      <p className={styles.copy} ref={revealOnScroll}>
        {project.description}
        {project.kind === "website" && ` ${project.detail}`}
      </p>
      <div className={styles.media} ref={revealOnScroll}>
        <div className={styles.preview}>
          <Link href={href} transitionTypes={["to-projects"]} tabIndex={-1} aria-label={project.title}>
            <ProjectImage
              project={project}
              eager={eager}
              className={styles.image}
              sizes="(max-width: 650px) 90vw, (max-width: 1000px) 30vw, min(22vw, 380px)"
            />
          </Link>
          <ProjectDialog project={project}>
            <button type="button" className={styles.expand} aria-label={`Увеличить превью «${project.title}»`}>
              <Maximize2 size={16} aria-hidden />
            </button>
          </ProjectDialog>
        </div>
        <ProjectLinks project={project} className={styles.links} />
      </div>
    </article>
  );
}
