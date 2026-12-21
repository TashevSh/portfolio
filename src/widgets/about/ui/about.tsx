import { Brief } from "./brief";
import { TechStack } from "./tech-stack";
import styles from "./about.module.css";

export function About() {
  return (
    <section id="about" className="frame section-block" aria-labelledby="about-title">
      <div className={styles.bio}>
        <h2 id="about-title" className="section-title">Обо мне</h2>
        <div>
          <Brief />
          <p className={styles.description}>
            На фронтенде работаю с React и Vue. Настраиваю серверный рендеринг
            и оптимизирую загрузку страниц. На бэкенде пишу API на Node.js
            и проектирую базы данных.
          </p>
        </div>
      </div>
      <TechStack />
    </section>
  );
}
