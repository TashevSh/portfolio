"use client";

import { useLenis } from "lenis/react";
import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useRef, type ReactElement } from "react";
import type { Project, WebsiteProject } from "../model/projects";
import { ProjectImage } from "./project-image";
import { ProjectLinks } from "./project-links";
import styles from "./project-dialog.module.css";

type ProjectDialogProps = {
  children: ReactElement;
} & (
  | { project: WebsiteProject; previewOnly?: false }
  | { project: Project; previewOnly: true }
);

export function ProjectDialog({ project, children, previewOnly }: ProjectDialogProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const portrait = project.kind === "system" && project.preview === "portrait";

  return (
    <Dialog.Root onOpenChange={(open) => { if (open) lenis?.reset(); }}>
      <Dialog.Trigger asChild ref={trigger}>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay data-lenis-prevent className={styles.overlay}>
          <Dialog.Content
            className={styles.dialog}
            data-preview={previewOnly}
            data-portrait={portrait || undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              trigger.current?.focus({ preventScroll: true });
            }}
          >
            <Dialog.Close aria-label="Закрыть проект" className={styles.close}>
              <X size={22} aria-hidden />
            </Dialog.Close>
            {previewOnly && (
              <div className={portrait ? "sr-only" : styles.caption}>
                <Dialog.Title>{project.title}</Dialog.Title>
                <Dialog.Description>{project.category}</Dialog.Description>
              </div>
            )}
            <ProjectImage className={styles.detailImage} project={project} />
            {!previewOnly && (
              <div className={styles.detailBody}>
                <Dialog.Title className={styles.title}>{project.title}</Dialog.Title>
                <Dialog.Description>{project.description}</Dialog.Description>
                <p>{project.detail}</p>
                <ProjectLinks project={project} className={styles.links} />
              </div>
            )}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
