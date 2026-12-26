import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/entities/project";
import { caseStudies } from "@/entities/project/model/case-studies";
import { Contacts } from "@/widgets/contacts";
import { Header } from "@/widgets/header";
import { ProjectDetails } from "@/widgets/project-details";
import { PageReveals } from "../../page-reveals";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

function findProject(id: string) {
  return projects.find((project) => project.id === id) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/projects/[id]">): Promise<Metadata> {
  const project = findProject((await params).id);
  const title = `${project.title} — Tashev Shahzodbek`;
  const description = caseStudies[project.id].intro;

  return {
    title,
    description,
    metadataBase: new URL("https://tashev.uz"),
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title,
      description,
      images: [{ url: `/projects/${project.id}.webp`, alt: project.alt }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[id]">) {
  const project = findProject((await params).id);

  return (
    <>
      <a className="skip-link" href="#development">К описанию разработки</a>
      <Header page="projects" />
      <main id="home">
        <ProjectDetails project={project} />
      </main>
      <Contacts />
      <PageReveals key={project.id} />
    </>
  );
}
