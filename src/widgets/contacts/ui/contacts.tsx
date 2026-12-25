import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siGithub, siTelegram } from "simple-icons";
import { profile } from "@/entities/developer";
import { BrandIcon } from "@/shared/ui/brand-icon";
import { Titanium } from "@/shared/ui/titanium";
import { CopyEmail } from "./copy-email";
import styles from "./contacts.module.css";

export function Contacts() {
  return (
    <footer className={styles.contacts} id="contacts" aria-labelledby="contacts-title">
      <Titanium variant="frame" className={styles.art} />
      <div className={`frame ${styles.inner}`}>
        <div className={styles.center}>
          <h2 className="metal" id="contacts-title" data-enter="heading">Обсудим проект?</h2>
          <div className={styles.email} data-enter="content">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail />
          </div>
          <div className={styles.links} data-enter="content">
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a>
            <a href={profile.github} rel="noreferrer" target="_blank">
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
          <span>© {profile.name}</span>
          <a href="#home">Наверх <ArrowUp size={17} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
