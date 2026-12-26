import Image from "next/image";
import type { Project } from "../model/projects";

type ProjectImageProps = {
  project: Project;
  className: string;
  eager?: boolean;
};

export function ProjectImage({ project, className, eager }: ProjectImageProps) {
  const { width, height } = project.imageSize ?? { width: 1600, height: 1000 };

  return (
    <span className={`shine block ${className}`} data-portrait={height > width || undefined}>
      <Image
        src={`/projects/${project.id}.webp`}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        unoptimized
        alt={project.alt}
      />
    </span>
  );
}
