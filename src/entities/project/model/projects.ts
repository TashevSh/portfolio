type ProjectLink = {
  href: string;
  label: string;
};

type ProjectInfo = {
  id: string;
  title: string;
  category: string;
  description: string;
  alt: string;
  imageSize?: { width: number; height: number };
};

export type WebsiteProject = ProjectInfo & {
  kind: "website";
  featuredOrder?: number;
  detail: string;
  links: [ProjectLink, ...ProjectLink[]];
};

type SystemProject = ProjectInfo & {
  kind: "system";
  preview: "logo" | "screenshot" | "portrait";
  links?: ProjectLink[];
};

export type Project = WebsiteProject | SystemProject;

export const projects: Project[] = [
  {
    id: "splay",
    kind: "website",
    featuredOrder: 1,
    title: "Splay",
    category: "Онлайн-кинотеатр и Smart TV",
    alt: "Лендинг Splay с подборкой фильмов",
    description: "Участвовал в разработке стриминговой платформы Splay. Самостоятельно спроектировал и запустил приложение для Smart TV на React. Разработал лендинг и сейчас поддерживаю весь фронтенд платформы.",
    detail: "Прямые эфиры Splay смотрят более 8 000 человек, а приложение скачали свыше 100 000 раз.",
    links: [
      { href: "https://landing.splay.uz/ru", label: "Открыть лендинг" },
      { href: "https://splay.uz/", label: "Открыть основной сайт" },
    ],
  },
  {
    id: "govorit-tashkent",
    kind: "system",
    preview: "logo",
    title: "Govorit Tashkent",
    category: "Система для персонала",
    alt: "Логотип «Говорит Ташкент» на оранжевом фоне",
    links: [{ href: "https://www.govorit-tashkent.uz/", label: "Сайт проекта" }],
    description: "С нуля разработал внутреннюю систему для персонала Govorit Tashkent. Спроектировал базу данных, реализовал серверную логику и создал интерфейс для сотрудников.",
  },
  {
    id: "iccu",
    kind: "website",
    featuredOrder: 2,
    title: "Центр исламской цивилизации",
    category: "Сайт и музейные инсталляции",
    alt: "Купол Центра исламской цивилизации на главной странице сайта",
    description: "Переработал интерфейс официального сайта и оптимизировал его для поисковых систем. За одну неделю на сайт зашли более 100 000 человек.",
    detail: "Для выставочных залов разрабатываю интерактивные экраны, на которых посетители знакомятся с историей и трудами учёных.",
    links: [{ href: "https://iccu.uz/ru", label: "Открыть сайт" }],
  },
  {
    id: "neovex",
    kind: "website",
    featuredOrder: 3,
    title: "Neovex",
    category: "Интерактивный сайт IT-студии",
    alt: "Подмигивающий робот-гид на главной странице Neovex",
    description: "На главной странице прокрутка управляет анимацией робота-гида. Презентация показывает, как он строит маршрут по музею и отвечает на вопросы посетителей.",
    detail: "В портфолио студии можно посмотреть видео и презентации других разработок, от синхронного переводчика до виртуальной примерочной.",
    links: [{ href: "https://neovex.uz/", label: "Открыть сайт" }],
  },
  {
    id: "ark",
    kind: "system",
    preview: "logo",
    title: "ARK",
    category: "Библиотечный модуль",
    alt: "Белый логотип ARK на синем фоне",
    description: "В библиотечном модуле ARK разработал интерфейс и серверную часть бронирования мест. Читатель выбирает место на плане зала, а сервер проверяет, свободно ли оно в указанное время. Подключил электронный каталог Koha.",
  },
  {
    id: "stv",
    kind: "website",
    featuredOrder: 6,
    title: "STV",
    category: "Новости и городской гид",
    alt: "Панорама площади Регистан в путеводителе по Самарканду на STV",
    description: "Подключился к проекту на середине разработки и взял на себя весь оставшийся фронтенд. Завершил новостную ленту, путеводитель по Самарканду и площадку объявлений.",
    detail: "Около половины клиентской части портала я реализовал самостоятельно. Команда выпустила проект в срок.",
    links: [{ href: "https://stv.uz/ru", label: "Открыть портал" }],
  },
  {
    id: "elite-level",
    kind: "website",
    featuredOrder: 5,
    title: "Elite Level Renovation",
    category: "Ремонт и отделка в ОАЭ",
    alt: "Современная вилла с бассейном на главной странице Elite Level",
    description: "Сайт компании, которая занимается ремонтом и отделкой в Дубае и Абу-Даби. В галерее можно посмотреть готовые проекты квартир, вилл и офисов.",
    detail: "Чтобы запросить смету и сроки ремонта, заказчик заполняет форму в два шага. Сайт доступен на четырёх языках, включая арабский.",
    links: [{ href: "https://elitelevel-renovation.com/", label: "Открыть сайт" }],
  },
  {
    id: "hdmg",
    kind: "website",
    featuredOrder: 4,
    title: "HD Magazine",
    category: "Онлайн-журнал Humo Documentary",
    alt: "Главная страница HD Magazine с фотографией горной дороги в посёлке Мачай",
    description: "Самостоятельно разработал весь сайт HD Magazine — онлайн-журнала Humo Documentary о людях, местах и традициях Центральной Азии.",
    detail: "Реализовал поиск по журналу, страницы авторов и фотогалереи. Для редакции добавил предпросмотр статей.",
    links: [{ href: "https://mag.humodoc.com/", label: "Открыть журнал" }],
  },
  {
    id: "sharof-rashidov",
    kind: "system",
    preview: "screenshot",
    title: "Музей Шарафа Рашидова",
    category: "Мобильный гид с дополненной реальностью",
    alt: "Главная страница сайта музея с архивным портретом Шарафа Рашидова",
    description: "Работал над мобильным гидом по музею. Реализовал сканирование QR-кодов экспонатов и показ материалов в дополненной реальности. Для сотрудников сделал инструмент, который помогает привязать эти материалы к месту в зале.",
  },
  {
    id: "mosaic",
    kind: "system",
    preview: "logo",
    title: "Мозаика мнений",
    category: "ИИ-исследователь",
    alt: "Логотип «Мозаики мнений» с четырьмя цветными плитками на сиреневом фоне",
    description: "Разработал сервис, который собирает публикации по заданной теме из СМИ и соцсетей. ИИ анализирует тональность текстов и делит публикации на положительные, отрицательные и нейтральные. В итоговом отчёте сервис сопоставляет мнения авторов и приводит ссылки на источники.",
  },
  {
    id: "ict-week",
    kind: "system",
    preview: "screenshot",
    title: "ICT Week 2026",
    category: "Интерактивный стенд Neovex",
    alt: "Экран стенда Neovex на ICT Week с роботом-гидом и каруселью проектов",
    description: "Готовил выступление команды Neovex на ICT Week 2026. Для выставочного стенда разработал приложение на трёх языках. На сенсорном экране посетители могли выбрать один из шести проектов команды, посмотреть ролик или открыть презентацию.",
  },
  {
    id: "sony-headphones",
    kind: "website",
    title: "Sony Headphones",
    category: "Концепт интерактивного лендинга",
    alt: "Наушники Sony в разобранном виде на странице с характеристиками динамика",
    description: "Привязал воспроизведение 3D-ролика к прокрутке страницы. При движении вниз наушники разбираются на детали, а при движении вверх собираются обратно.",
    detail: "Синхронизировал текст с видео, чтобы характеристики динамиков и микрофонов появлялись вместе с ними в кадре.",
    links: [{ href: "https://headphones-two-xi.vercel.app/", label: "Открыть демо" }],
  },
  {
    id: "museum-kiosk",
    kind: "system",
    preview: "portrait",
    imageSize: { width: 1200, height: 1724 },
    title: "Музейный киоск",
    category: "Интерактивная экспозиция о Тимуридах",
    alt: "Портрет Мирзо Улугбека на фоне звёздного неба",
    description: "Разработал интерфейс сенсорного киоска для Центра исламской цивилизации в Узбекистане. В разделе о Мирзо Улугбеке посетители могут изучить его биографию, узнать об астрономических открытиях и посмотреть видеосюжет.",
  },
];

export const featuredProjects = projects
  .filter(
    (project): project is WebsiteProject & { featuredOrder: number } =>
      project.kind === "website" && project.featuredOrder !== undefined,
  )
  .sort((a, b) => a.featuredOrder - b.featuredOrder);
