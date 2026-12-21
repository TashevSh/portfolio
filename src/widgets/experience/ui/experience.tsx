import { ArrowDownToLine } from "lucide-react";
import { profile } from "@/entities/developer";
import styles from "./experience.module.css";

const records = [
  {
    company: "Intersoft Tech",
    period: "Май 2025 — сейчас",
    position: "Frontend Web Developer",
    info: "Развиваю Splay, работаю над цифровыми продуктами Центра исламской цивилизации. Участвовал в запуске STV и разработке Ambar.",
  },
  {
    company: "INHA University in Tashkent",
    period: "2024 — 2028",
    position: "School of Computer and Information Engineering",
    info: "Учусь на программе бакалавриата по компьютерной и информационной инженерии.",
  },
  {
    company: "PROWEB",
    period: "2022 — 2023",
    position: "Web Development",
    info: "Окончил курс веб-разработки.",
  },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className={`frame section-block ${styles.experience}`}>
      <div>
        <h2 id="experience-title" className="section-title">Опыт и<br /> образование</h2>
        <a className={styles.resume} href={profile.cv} download>
          Скачать резюме <ArrowDownToLine size={18} strokeWidth={1.65} aria-hidden />
        </a>
      </div>
      <ol>
        {records.map(({ company, period, position, info }) => (
          <li key={company} className={styles.entry}>
            <p className={styles.when}>{period}</p>
            <h3>{company}</h3>
            <p className={styles.position}>{position}</p>
            <p className={styles.description}>{info}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
