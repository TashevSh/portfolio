import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { featuredProjects } from "@/entities/project";
import { ProjectCard } from "./project-card";
import styles from "./work.module.css";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-block border-t-0">
      <div className="frame">
        <h2 id="work-title" className="section-title" data-enter="heading">Избранные проекты</h2>
        <div className={styles.grid}>
          {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <Link className={styles.allProjects} href="/projects" transitionTypes={["to-projects"]} data-enter="content">
          Смотреть все
          <span className={styles.allProjectsArrow} aria-hidden>
            <ArrowRight size={21} />
            <ArrowRight size={21} />
          </span>
        </Link>
      </div>
    </section>
  );
}
