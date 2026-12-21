import Image from "next/image";
import type { Project } from "@/entities/project";

type ProjectImageProps = {
  project: Project;
  className: string;
};

export function ProjectImage({ project, className }: ProjectImageProps) {
  return (
    <span className={`shine block ${className}`}>
      <Image
        src={`/projects/${project.id}.webp`}
        width={1600}
        height={1000}
        unoptimized
        alt={project.alt}
      />
    </span>
  );
}
