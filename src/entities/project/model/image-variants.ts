import type { Project } from "./projects";

// Original widths for 16:10 covers larger than the default 1600px.
const wideCovers: Partial<Record<Project["id"], number>> = {
  splay: 1904,
  "elite-level": 1920,
  hdmg: 1920,
  neovex: 1920,
};

export function projectCover(project: Project) {
  const width = project.imageSize?.width ?? wideCovers[project.id] ?? 1600;
  return {
    src: `/projects/${project.id}.webp`,
    width,
    height: project.imageSize?.height ?? (width * 5) / 8,
    alt: project.alt,
  };
}

export function imageVariants(src: string, originalWidth: number) {
  return [320, 384, 512, 640, 768, 960, 1152, 1440]
    // Use the original near its native size instead of recompressing it.
    .filter((width) => width <= originalWidth * 0.8)
    .map((width) => ({ src: src.replace(/\.webp$/, `-${width}.webp`), width }));
}
