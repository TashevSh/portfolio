import { About } from "@/widgets/about";
import { Contacts } from "@/widgets/contacts";
import { Experience } from "@/widgets/experience";
import { Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";
import { SelectedWork } from "@/widgets/selected-work";
import { HomeReveals } from "./home-reveals";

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
      <HomeReveals />
    </>
  );
}
