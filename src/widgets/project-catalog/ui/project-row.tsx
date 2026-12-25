import { Maximize2 } from "lucide-react";
import { ProjectDialog, ProjectImage, ProjectLinks, type Project } from "@/entities/project";
import styles from "./project-catalog.module.css";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className={styles.row}>
      <div className={styles.identity}>
        <h2>{project.title}</h2>
        <p>{project.category}</p>
      </div>
      <p className={styles.copy}>
        {project.description}
        {project.kind === "website" && ` ${project.detail}`}
      </p>
      <div className={styles.media}>
        <ProjectDialog project={project} previewOnly>
          <button
            type="button"
            className={styles.preview}
            aria-label={`Увеличить превью «${project.title}»`}
          >
            <ProjectImage project={project} className={styles.image} />
            <span className={styles.expand}><Maximize2 size={16} aria-hidden /></span>
          </button>
        </ProjectDialog>
        <ProjectLinks project={project} className={styles.links} />
      </div>
    </article>
  );
}
