import type { Metadata } from "next";
import { Contacts } from "@/widgets/contacts";
import { Header } from "@/widgets/header";
import { ProjectCatalog } from "@/widgets/project-catalog";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "Все проекты — Tashev Shahzodbek",
  description: "Сайты, приложения и внутренние системы Шахзода Ташева. Splay, Govorit Tashkent, ARK, музейные проекты и другие работы.",
};

export default function ProjectsPage() {
  return (
    <>
      <a className="skip-link" href="#projects">Перейти к проектам</a>
      <Header page="projects" />
      <main id="home">
        <ProjectCatalog />
      </main>
      <Contacts />
    </>
  );
}
