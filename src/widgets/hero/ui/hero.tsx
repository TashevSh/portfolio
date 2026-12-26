"use client";

import { ArrowDownRight, ArrowUpRight, CodeXml } from "lucide-react";
import { siGithub } from "simple-icons";
import { useContent } from "@/shared/content/live";
import { BrandIcon } from "@/shared/ui/brand-icon";
import { Button } from "@/shared/ui/button";
import { Titanium } from "@/shared/ui/titanium";
import { HeroIntro } from "./hero-intro";
import { Location } from "./location";
import styles from "./hero.module.css";

export function Hero() {
  const { home } = useContent();

  return (
    <section id="home" className={styles.hero} aria-label="Знакомство">
      <Titanium variant="loop" className={styles.art} />
      <div className={`frame ${styles.content}`}>
        <HeroIntro lines={[home.nameFirstLine, home.nameSecondLine]}>
          <p className={styles.role} lang="en">
            <CodeXml size={30} strokeWidth={1.65} aria-hidden />
            {home.role}
          </p>
          <div className={styles.actions}>
            <span className={styles.primaryWrap}>
              <Button asChild className={styles.primary}>
                <a href="#work">
                  {home.projectCta}
                  <span className={styles.projectArrow} aria-hidden>
                    <ArrowDownRight />
                    <ArrowDownRight />
                  </span>
                </a>
              </Button>
            </span>
            <a href={home.github} className={styles.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <BrandIcon icon={siGithub} size={21} />
              <span className={styles.githubLabel} aria-hidden>
                {Array.from("GitHub", (letter, index) => (
                  <span key={letter} style={{ transitionDelay: `${index * 16}ms` }}>{letter}</span>
                ))}
              </span>
              <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
            </a>
          </div>
        </HeroIntro>
        <div className={styles.location}><Location label={home.location} /></div>
      </div>
    </section>
  );
}
