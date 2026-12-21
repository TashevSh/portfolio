import { ArrowUpRight, X } from "lucide-react";
import { Dialog } from "radix-ui";
import type { Project } from "@/entities/project";
import { ProjectImage } from "./project-image";
import styles from "./work.module.css";

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay data-lenis-prevent className={styles.overlay}>
        <Dialog.Content className={styles.dialog}>
          <Dialog.Close aria-label="Закрыть проект" className={styles.close}>
            <X size={22} aria-hidden />
          </Dialog.Close>
          <ProjectImage className={styles.detailImage} project={project} />
          <div className={styles.detailBody}>
            <Dialog.Title className={styles.title}>{project.title}</Dialog.Title>
            <Dialog.Description>{project.description}</Dialog.Description>
            <p>{project.detail}</p>
            <a href={project.href} target="_blank" rel="noreferrer">
              {project.linkLabel} <ArrowUpRight size={20} aria-hidden />
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Overlay>
    </Dialog.Portal>
  );
}
