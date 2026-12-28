import type { Metadata } from "next";
import { About } from "@/widgets/about";
import { Contacts } from "@/widgets/contacts";
import { Experience } from "@/widgets/experience";
import { Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";
import { SelectedWork } from "@/widgets/selected-work";
import { PageReveals } from "./page-reveals";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#work">Перейти к проектам</a>
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <About />
        <Experience />
      </main>
      <Contacts />
      <PageReveals />
    </>
  );
}
