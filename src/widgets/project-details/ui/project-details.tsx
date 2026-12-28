"use client";

import { ArrowDown, ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ProjectDialog, ProjectImage, ProjectLinks, ProjectPicture, type Project } from "@/entities/project";
import { projectTools } from "@/entities/project/model/tools";
import { useContent } from "@/shared/content/live";
import { TechnologyLink } from "@/shared/ui/technology-link";
import styles from "./project-details.module.css";

const number = (value: number) => String(value).padStart(2, "0");

const coverSizes = {
  logo: "(max-width: 860px) 90vw, min(50vw, 890px)",
  portrait: "(max-width: 860px) 34vw, min(19vw, 340px)",
  screenshot: "(max-width: 860px) 75vw, min(42vw, 750px)",
};

function Stack({ names }: { names: string[] }) {
  return (
    <ul className={styles.stack}>
      {names.map((name, index) => {
        const tool = projectTools.get(name);
        return (
          <li key={name} data-enter="content" style={{ "--enter-delay": `${index * 24}ms` } as CSSProperties}>
            {tool ? <TechnologyLink tool={tool} /> : name}
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectDetails({ project: initialProject }: { project: Project }) {
  const { home, projects, studies } = useContent();
  const index = projects.findIndex(({ id }) => id === initialProject.id);
  const project = projects[index];
  const previous = projects.at(index - 1)!;
  const next = projects[(index + 1) % projects.length];
  const { title, id } = project;
  const { intro, role, stack, chapters } = studies[id];
  const slides = chapters.flatMap(({ image }) => image ?? []);
  const cover = (
    <span className={styles.cover} data-project={id} data-preview={project.preview}>
      <ProjectImage className={styles.artwork} project={project} sizes={coverSizes[project.preview ?? "screenshot"]} eager />
    </span>
  );

  return (
    <article className={`frame ${styles.page}`}>
      <nav className={styles.browse} aria-label="Навигация по проектам">
        <Link href="/projects" className={styles.back} transitionTypes={["to-home"]}>
          <ArrowLeft size={18} aria-hidden /> {home.catalogTitle}
        </Link>
        <div className={styles.pager}>
          <span>{number(index + 1)} <span>/</span> {number(projects.length)}</span>
          <Link
            href={`/projects/${previous.id}`}
            aria-label={`Предыдущий проект — ${previous.title}`}
            className="icon-control"
            transitionTypes={["to-home"]}
          >
            <ArrowLeft size={19} aria-hidden />
          </Link>
          <Link
            href={`/projects/${next.id}`}
            aria-label={`${home.nextProject} — ${next.title}`}
            className="icon-control"
            transitionTypes={["to-projects"]}
          >
            <ArrowRight size={19} aria-hidden />
          </Link>
        </div>
      </nav>

      <div className={styles.hero}>
        <div className={styles.summary}>
          <p className={styles.category}>{project.category}</p>
          <h1 className={`metal section-title ${styles.title}`} data-long={title.length > 12 || undefined}>
            {title}
          </h1>
          <p className={styles.intro}>{intro}</p>
          <div className={styles.actions}>
            <a href="#development">
              {home.development}
              <span className={styles.down} aria-hidden>
                <ArrowDown size="1.2em" />
              </span>
            </a>
            <ProjectLinks project={project} className={styles.visit} buttons />
          </div>
        </div>
        {slides.length ? (
          <ProjectDialog project={project} slides={slides}>
            <button type="button" className={styles.open} aria-label={`Открыть галерею проекта «${title}»`}>
              {cover}
              <span className={styles.zoom}><Maximize2 size={18} aria-hidden /></span>
            </button>
          </ProjectDialog>
        ) : cover}
      </div>

      <dl className={styles.facts} id="development">
        <div data-enter="content">
          <dt>{home.myRole}</dt>
          <dd>{role}</dd>
        </div>
        <div>
          <dt data-enter="content">{home.projectStack}</dt>
          <dd><Stack names={stack} /></dd>
        </div>
      </dl>

      <div className={styles.story} data-text-only={!slides.length || undefined}>
        {chapters.map(({ title, text, image }, chapterIndex) => (
          <section
            key={image?.src ?? chapterIndex}
            id={`chapter-${chapterIndex + 1}`}
            className={styles.chapter}
            data-image-side={image && (image.side ?? (chapterIndex % 2 === 0 ? "left" : "right"))}
          >
            <h2 data-enter="heading">{title}</h2>
            <p data-enter="content">{text}</p>
            {image && (
              <figure data-enter="preview">
                <ProjectDialog project={project} slides={slides} initialSlide={slides.indexOf(image) + 1}>
                  <button
                    type="button"
                    className={`shine ${styles.shot}`}
                    aria-label={`Увеличить изображение «${image.alt}»`}
                  >
                    <ProjectPicture
                      {...image}
                      sizes="(max-width: 860px) 90vw, (max-width: 1100px) 42vw, min(51vw, 910px)"
                    />
                    <span className={styles.zoom}><Maximize2 size={18} aria-hidden /></span>
                  </button>
                </ProjectDialog>
              </figure>
            )}
          </section>
        ))}
      </div>

      <Link href={`/projects/${next.id}`} className={styles.next} transitionTypes={["to-projects"]} data-enter="content">
        <ProjectImage className={styles.thumbnail} project={next} sizes="(max-width: 860px) 20vw, min(14vw, 250px)" />
        <div>
          <p>{home.nextProject}</p>
          <h2>{next.title}</h2>
        </div>
        <ArrowRight aria-hidden />
      </Link>
    </article>
  );
}
