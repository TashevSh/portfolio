import type { MetadataRoute } from "next";
import { projects } from "@/entities/project/model/projects";
import { siteUrl } from "./site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", ...projects.map(({ id }) => `/projects/${id}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
