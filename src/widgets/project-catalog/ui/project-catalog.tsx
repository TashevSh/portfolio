"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { projects, type Project } from "@/entities/project";
import { ProjectRow } from "./project-row";
import styles from "./project-catalog.module.css";

type Filter = "all" | Project["kind"];

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "website", label: "Сайты" },
  { id: "system", label: "Системы и приложения" },
];

function filterProjects(filter: Filter) {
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
  const visible = filterProjects(active);

  return (
    <div className={`frame ${styles.catalog}`}>
      <div className={styles.heading}>
        <h1 className={`section-title metal ${styles.title}`}>Все проекты</h1>
        <div className={styles.filters} role="group" aria-label="Тип проекта">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === id}
              aria-controls="projects"
              onClick={() => selectFilter(id)}
            >
              {label}<sup aria-hidden>{filterProjects(id).length}</sup>
            </button>
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">Показано проектов — {visible.length}</span>
      <ul id="projects" role="list" aria-label="Проекты" className={styles.list}>
        {visible.map((project) => (
          <li key={project.id}><ProjectRow project={project} /></li>
        ))}
      </ul>
    </div>
  );
}
