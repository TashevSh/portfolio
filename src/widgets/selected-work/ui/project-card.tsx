"use client";

import { m, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { PointerEvent } from "react";
import { ProjectImage, type Project } from "@/entities/project";
import { revealOnScroll } from "@/shared/lib/reveal-on-scroll";
import styles from "./work.module.css";

const response = { stiffness: 160, damping: 24 };

export function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, response);
  const rotateY = useSpring(0, response);

  function tilt(event: PointerEvent<HTMLAnchorElement>) {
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
      <Link
        className={styles.card}
        href={`/projects/${project.id}`}
        transitionTypes={["to-projects"]}
        aria-label={`Подробнее о проекте «${project.title}»`}
        onPointerMove={tilt}
        onPointerLeave={reset}
        onClick={reset}
      >
        <span className={styles.stage} data-project={project.id} ref={revealOnScroll}>
          <m.span className={styles.preview} style={{ rotateX, rotateY }}>
            <ProjectImage className={styles.screen} project={project} sizes="(max-width: 760px) 80vw, min(40vw, 710px)" />
          </m.span>
        </span>
        <span className={styles.caption} ref={revealOnScroll}>
          <span>
            <span className={styles.title}>{project.title}</span>
            <span className={styles.category}>{project.category}</span>
          </span>
          <ArrowUpRight size={30} strokeWidth={1.5} aria-hidden />
        </span>
      </Link>
    </article>
  );
}
