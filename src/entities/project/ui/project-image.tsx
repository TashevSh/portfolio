import Image from "next/image";
import type { Project } from "../model/projects";

type ProjectImageProps = {
  project: Project;
  className: string;
};

export function ProjectImage({ project, className }: ProjectImageProps) {
  const { width, height } = project.imageSize ?? { width: 1600, height: 1000 };

  return (
    <span className={`shine block ${className}`} data-portrait={height > width || undefined}>
      <Image
        src={`/projects/${project.id}.webp`}
        width={width}
        height={height}
        unoptimized
        alt={project.alt}
      />
    </span>
  );
}
