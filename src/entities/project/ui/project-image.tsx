import { imageVariants, projectCover } from "../model/image-variants";
import type { Project } from "../model/projects";

type PictureProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  sizes: string;
  eager?: boolean;
};

export function ProjectPicture({ src, alt, width = 1600, height = 1000, sizes, className, eager }: PictureProps) {
  const variants = [...imageVariants(src, width), { src, width }];
  return (
    <picture className={className ?? "block"} data-portrait={height > width || undefined}>
      {process.env.NODE_ENV === "production" && (
        <source
          type="image/webp"
          sizes={sizes}
          srcSet={variants.map((v) => `${v.src} ${v.width}w`).join(", ")}
        />
      )}
      <img
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : undefined}
      />
    </picture>
  );
}

type ProjectImageProps = Pick<PictureProps, "sizes" | "eager"> & {
  project: Project;
  className: string;
};

export function ProjectImage({ project, className, ...props }: ProjectImageProps) {
  return <ProjectPicture {...projectCover(project)} {...props} className={`shine block ${className}`} />;
}
