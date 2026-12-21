import { projects } from "@/entities/project";
import { ProjectCard } from "./project-card";
import styles from "./work.module.css";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-block border-t-0">
      <div className="frame">
        <h2 id="work-title" className="section-title">Избранные проекты</h2>
        <div className={styles.grid}>
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
