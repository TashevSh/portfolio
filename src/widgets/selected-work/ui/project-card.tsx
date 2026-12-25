"use client";

import { m, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";
import { ProjectDialog, ProjectImage, type WebsiteProject } from "@/entities/project";
import styles from "./work.module.css";

const response = { stiffness: 160, damping: 24 };

export function ProjectCard({ project }: { project: WebsiteProject }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, response);
  const rotateY = useSpring(0, response);

  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 9);
    rotateX.set((0.5 - (event.clientY - rect.top) / rect.height) * 8);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <article className={styles.project}>
      <ProjectDialog project={project}>
        <button
          className={styles.card}
          type="button"
          aria-label={`Подробнее о проекте «${project.title}»`}
          onPointerMove={tilt}
          onPointerLeave={reset}
          onClick={reset}
        >
          <span className={styles.stage} data-project={project.id}>
            <m.span
              className={styles.preview}
              style={{ rotateX, rotateY }}
              initial={{ y: "12%", scale: 0.92 }}
              whileInView={{ y: 0, scale: 1 }}
              viewport={{ amount: 0.2, once: true }}
              transition={{ duration: 0.85 }}
            >
              <ProjectImage className={styles.screen} project={project} />
            </m.span>
          </span>
          <span className={styles.caption}>
            <span>
              <span className={styles.title}>{project.title}</span>
              <span className={styles.category}>{project.category}</span>
            </span>
            <ArrowUpRight size={30} strokeWidth={1.5} aria-hidden />
          </span>
        </button>
      </ProjectDialog>
    </article>
  );
}
