"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { Project } from "@/entities/project";
import { useContent } from "@/shared/content/live";
import { ProjectRow } from "./project-row";
import styles from "./project-catalog.module.css";

type Filter = "all" | Project["kind"];

const filters = [
  { id: "all", label: "allFilter" },
  { id: "website", label: "websiteFilter" },
  { id: "system", label: "systemFilter" },
] as const;

function filterProjects(projects: Project[], filter: Filter) {
  return filter === "all" ? projects : projects.filter((project) => project.kind === filter);
}

export function ProjectCatalog() {
  return (
    <Suspense fallback={<CatalogList active="all" />}>
      <FilteredCatalog />
    </Suspense>
  );
}

function FilteredCatalog() {
  const type = useSearchParams().get("type");
  return <CatalogList active={filters.find(({ id }) => id === type)?.id ?? "all"} />;
}

function selectFilter(filter: Filter) {
  const url = new URL(window.location.href);
  if (filter === "all") url.searchParams.delete("type");
  else url.searchParams.set("type", filter);
  window.history.replaceState(null, "", url);
}

function CatalogList({ active }: { active: Filter }) {
  const { home, projects } = useContent();
  const visible = filterProjects(projects, active);

  return (
    <div className={`frame ${styles.catalog}`}>
      <div className={styles.heading}>
        <h1 className={`section-title metal ${styles.title}`}>{home.catalogTitle}</h1>
        <div className={styles.filters} role="group" aria-label="Тип проекта">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === id}
              aria-controls="projects"
              onClick={() => selectFilter(id)}
            >
              {home[label]}<sup aria-hidden>{filterProjects(projects, id).length}</sup>
            </button>
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">Показано проектов — {visible.length}</span>
      <ul id="projects" role="list" aria-label="Проекты" className={styles.list}>
        {visible.map((project, index) => (
          <li key={project.id}>
            <ProjectRow project={project} label={home.projectLink} eager={index === 0} />
          </li>
        ))}
      </ul>
    </div>
  );
}
