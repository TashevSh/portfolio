type ExperienceRecord = {
  organization: string;
  period: string;
  position: string;
  highlights?: string[];
  info?: string;
};

const records: ExperienceRecord[] = [
  {
    organization: "Intersoft Tech",
    period: "Январь 2025 — настоящее время",
    position: "Fullstack Developer",
    highlights: [
      "На бэкенде реализую бизнес-логику и валидацию данных. На фронтенде разрабатываю интерфейсы и подключаю их к API.",
      "Реализовал поиск публикаций на нескольких языках и подключил ИИ для анализа тональности текстов.",
      "Участвовал в разработке и поддержке стриминговой платформы, приложение которой скачали более 100 000 раз.",
      "С нуля разработал и запустил приложение для Smart TV на React. Реализовал управление с пульта.",
      "Руководил редизайном и поисковой оптимизацией государственного портала. За одну неделю сайт посетили более 100 000 человек.",
      "Создал интерфейс музейного киоска с поиском по экспонатам и добавил на сайт музея просмотр 3D-моделей.",
      "Самостоятельно реализовал 50 % клиентской части новостного портала. Вместе с командой запустил его в срок.",
    ],
  },
  {
    organization: "INHA University in Tashkent",
    period: "2024 — 2028",
    position: "School of Computer and Information Engineering",
    info: "Учусь на программе бакалавриата по компьютерной и информационной инженерии.",
  },
  {
    organization: "PROWEB",
    period: "2022 — 2023",
    position: "Web Development",
    info: "Окончил курс веб-разработки.",
  },
];

export const home = {
  nameFirstLine: "Tashev",
  nameSecondLine: "Shahzodbek",
  role: "Full-stack Developer",
  location: "Ташкент, Узбекистан",
  projectCta: "Смотреть проекты",
  featuredTitle: "Избранные проекты",
  allProjectsCta: "Смотреть все",
  aboutTitle: "Обо мне",
  brief: "Я Шахзод, fullstack-разработчик с двухлетним коммерческим опытом.",
  about: "Создаю и ускоряю веб-приложения и стриминговые платформы. Проектирую модульную архитектуру, разрабатываю интерфейсы и API, настраиваю деплой. В команде и самостоятельно довожу продукты от идеи до релиза.",
  stackTitle: "Мой стек",
  experienceFirstLine: "Опыт и",
  experienceSecondLine: "образование",
  downloadCv: "Скачать резюме",
  contactsTitle: "Обсудим проект?",
  email: "tashevshahzodbek@gmail.com",
  phone: "+998 94 675 52 54",
  github: "https://github.com/TashevSh",
  backToTop: "Наверх",
  navHome: "Главная",
  navProjects: "Проекты",
  navAbout: "Обо мне",
  navExperience: "Опыт",
  navContacts: "Контакты",
  navCv: "Резюме",
  catalogTitle: "Все проекты",
  allFilter: "Все",
  websiteFilter: "Сайты",
  systemFilter: "Системы и приложения",
  projectLink: "О проекте",
  development: "О разработке",
  myRole: "Моя роль",
  projectStack: "Стек проекта",
  nextProject: "Следующий проект",
  visitSite: "Перейти на сайт",
  records,
};
