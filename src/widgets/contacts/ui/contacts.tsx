"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siGithub, siTelegram } from "simple-icons";
import { profile } from "@/entities/developer";
import { useContent } from "@/shared/content/live";
import { BrandIcon } from "@/shared/ui/brand-icon";
import { Titanium } from "@/shared/ui/titanium";
import { CopyEmail } from "./copy-email";
import styles from "./contacts.module.css";

export function Contacts() {
  const { home } = useContent();

  return (
    <footer className={styles.contacts} id="contacts" aria-labelledby="contacts-title">
      <Titanium variant="frame" className={styles.art} />
      <div className={`frame ${styles.inner}`}>
        <div className={styles.center}>
          <h2 className="metal" id="contacts-title" data-enter="heading">{home.contactsTitle}</h2>
          <div className={styles.email} data-enter="content">
            <a href={`mailto:${home.email}`}>{home.email}</a>
            <CopyEmail email={home.email} />
          </div>
          <div className={styles.links} data-enter="content">
            <a href={`tel:${home.phone.replaceAll(" ", "")}`}>{home.phone}</a>
            <a href={home.github} rel="noreferrer" target="_blank">
              <BrandIcon icon={siGithub} size={19} /> GitHub <ArrowUpRight size={16} aria-hidden />
            </a>
            <a
              href={`https://t.me/${profile.telegram}`}
              aria-label={`Telegram @${profile.telegram}`}
              rel="noreferrer"
              target="_blank"
            >
              <BrandIcon icon={siTelegram} size={19} /> @{profile.telegram} <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
        <div className={styles.bottom} data-enter="content">
          <span>© {home.nameFirstLine} {home.nameSecondLine}</span>
          <a href="#home">{home.backToTop} <ArrowUp size={17} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
