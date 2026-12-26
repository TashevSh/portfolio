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
            Создаю и ускоряю веб-приложения и стриминговые платформы.
            Проектирую модульную архитектуру, разрабатываю интерфейсы и API,
            настраиваю деплой. В команде и самостоятельно довожу продукты
            от идеи до релиза.
          </p>
        </div>
      </div>
      <TechStack />
    </section>
  );
}
