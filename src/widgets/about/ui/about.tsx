import { Brief } from "./brief";
import { TechStack } from "./tech-stack";
import styles from "./about.module.css";

export function About() {
  return (
    <section id="about" className="frame section-block pb-0" aria-labelledby="about-title">
      <div className={styles.bio}>
        <h2 id="about-title" className="section-title" data-enter="heading">Обо мне</h2>
        <div>
          <Brief />
          <p className={styles.description} data-enter="content">
            Создаю и ускоряю веб-приложения и стриминговые платформы: от интерфейсов
            до серверной логики и деплоя. Умею брать продукт с нуля и выводить
            в релиз как в составе команды, так и самостоятельно.
          </p>
        </div>
      </div>
      <TechStack />
    </section>
  );
}
