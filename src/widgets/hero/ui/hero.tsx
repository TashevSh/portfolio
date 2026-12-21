import { ArrowDownRight, ArrowUpRight, CodeXml } from "lucide-react";
import { siGithub } from "simple-icons";
import { profile } from "@/entities/developer";
import { BrandIcon } from "@/shared/ui/brand-icon";
import { Button } from "@/shared/ui/button";
import { Titanium } from "@/shared/ui/titanium";
import { HeroIntro } from "./hero-intro";
import { Location } from "./location";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section id="home" className={styles.hero} aria-label="Знакомство">
      <Titanium variant="loop" className={styles.art} />
      <div className={`frame ${styles.content}`}>
        <HeroIntro>
          <p className={styles.role} lang="en">
            <CodeXml size={30} strokeWidth={1.65} aria-hidden />
            Full-stack Developer
          </p>
          <div className={styles.actions}>
            <span className={styles.primaryWrap}>
              <Button asChild className={`shine shine-button ${styles.primary}`}>
                <a href="#work">Смотреть проекты <ArrowDownRight aria-hidden /></a>
              </Button>
            </span>
            <a href={profile.github} className={styles.github} target="_blank" rel="noreferrer">
              <BrandIcon icon={siGithub} size={21} /> GitHub <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
            </a>
          </div>
        </HeroIntro>
        <div className={styles.location}><Location /></div>
      </div>
    </section>
  );
}
