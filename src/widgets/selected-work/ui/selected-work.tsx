"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getFeaturedProjects } from "@/entities/project";
import { useContent } from "@/shared/content/live";
import { ProjectCard } from "./project-card";
import styles from "./work.module.css";

export function SelectedWork() {
  const { home, projects } = useContent();
  const featuredProjects = getFeaturedProjects(projects);

  return (
    <section id="work" aria-labelledby="work-title" className="section-block border-t-0">
      <div className="frame">
        <h2 id="work-title" className="section-title" data-enter="heading">{home.featuredTitle}</h2>
        <div className={styles.grid}>
          {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <Link className={styles.allProjects} href="/projects" transitionTypes={["to-projects"]} data-enter="content">
          {home.allProjectsCta}
          <span className={styles.allProjectsArrow} aria-hidden>
            <ArrowRight size={21} />
            <ArrowRight size={21} />
          </span>
        </Link>
      </div>
    </section>
  );
}
