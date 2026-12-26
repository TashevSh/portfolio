import type { ProjectId } from "./case-studies";

type ProjectLink = {
  href: string;
  label: string;
  buttonLabel?: string;
};

type ProjectInfo = {
  id: ProjectId;
  featuredOrder?: number;
  title: string;
  category: string;
  description: string;
  alt: string;
  preview?: "logo" | "screenshot" | "portrait";
  imageSize?: { width: number; height: number };
};

export type WebsiteProject = ProjectInfo & {
  kind: "website";
  detail: string;
  links?: [ProjectLink, ...ProjectLink[]];
};

type SystemProject = ProjectInfo & {
  kind: "system";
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
      { href: "https://landing.splay.uz/ru", label: "Открыть лендинг", buttonLabel: "Лендинг" },
      { href: "https://splay.uz/", label: "Открыть основной сайт", buttonLabel: "Основной сайт" },
    ],
  },
  {
    id: "govorit-tashkent",
    kind: "system",
    featuredOrder: 5,
    preview: "logo",
    title: "Govorit Tashkent",
    category: "Fullstack · Система для гидов",
    alt: "Логотип «Говорит Ташкент» на оранжевом фоне",
    description: "Разработал внутреннюю систему для гидов и администраторов Govorit Tashkent. Объединил в ней расписание прогулок, расчёт выплат и учёт продаж. Спроектировал базу данных и API, создал интерфейс для сотрудников, настроил сервер и развернул приложение.",
  },
  {
    id: "iccu",
    kind: "website",
    preview: "logo",
    featuredOrder: 2,
    title: "Центр исламской цивилизации",
    category: "Fullstack · Портал и музейные инсталляции",
    alt: "Золотая эмблема Центра исламской цивилизации на тёмно-зелёном фоне с орнаментом",
    description: "Переработал интерфейс портала на Next.js и оптимизировал его для поисковых систем. За одну неделю сайт посетили более 100 000 человек.",
    detail: "На Django разработал API каталога рукописей и инструменты для редакторов. Для музея создаю интерактивные экраны с биографиями учёных.",
    links: [{ href: "https://iccu.uz/ru", label: "Открыть сайт" }],
  },
  {
    id: "neovex",
    kind: "website",
    featuredOrder: 3,
    title: "Neovex",
    category: "Интерактивная главная страница IT-студии",
    alt: "Подмигивающий робот-гид на главной странице Neovex",
    description: "Разработал главную страницу Neovex с анимированным роботом-гидом.",
    detail: "Связал движение робота, смену сцен и появление текста с прокруткой страницы. Посетитель сам задаёт темп презентации и может вернуться к любому моменту.",
    links: [{ href: "https://neovex.uz/", label: "Открыть сайт" }],
  },
  {
    id: "ark",
    kind: "system",
    featuredOrder: 4,
    preview: "logo",
    title: "ARK",
    category: "Fullstack · Библиотечный модуль",
    alt: "Белый логотип ARK на синем фоне",
    description: "В библиотечном модуле ARK разработал интерфейс и серверную часть бронирования мест. Читатель выбирает место на плане зала, а сервер проверяет, свободно ли оно в указанное время. Подключил электронный каталог Koha.",
  },
  {
    id: "stv",
    kind: "website",
    featuredOrder: 8,
    title: "STV",
    category: "Новости и городской гид",
    alt: "Главная страница STV с заголовком «Самарканд — сердце Востока» и фотогалереей",
    description: "Подключился к проекту на середине разработки и взял на себя весь оставшийся фронтенд. Завершил новостную ленту, путеводитель по Самарканду и площадку объявлений.",
    detail: "Около половины клиентской части портала я реализовал самостоятельно. Команда выпустила проект в срок.",
    links: [{ href: "https://stv.uz/ru", label: "Открыть портал" }],
  },
  {
    id: "elite-level",
    kind: "website",
    featuredOrder: 7,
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
    featuredOrder: 6,
    title: "HD Magazine",
    category: "Онлайн-журнал Humo Documentary",
    alt: "Главная страница HD Magazine с фотографией горной дороги в посёлке Мачай",
    description: "Самостоятельно разработал весь сайт HD Magazine — онлайн-журнала Humo Documentary о людях, местах и традициях Центральной Азии.",
    detail: "Реализовал поиск по журналу, страницы авторов и фотогалереи. Для редакции добавил предпросмотр статей.",
    links: [{ href: "https://mag.humodoc.com/", label: "Открыть журнал" }],
  },
  {
    id: "imam-al-bukhari",
    kind: "website",
    title: "Имам аль-Бухари",
    category: "Сайт мемориального комплекса",
    alt: "Мечеть с голубыми куполами на главной странице комплекса Имама аль-Бухари",
    description: "Разработал сайт с медиатекой на русском, узбекском и английском языках.",
    detail: "Создал собственную CMS на Django, где редакторы публикуют статьи и новости, управляют переводами и загружают фотографии и видео.",
    links: [{ href: "https://albukhari.devr.uz/ru", label: "Открыть сайт" }],
  },
  {
    id: "kmax-tv",
    kind: "system",
    preview: "logo",
    title: "KMAX TV",
    category: "Приложение для Smart TV",
    alt: "Логотип KMAX TV на тёмном фоне с объёмными фиолетовыми петлями",
    description: "Разработал KMAX TV — онлайн-кинотеатр для телевизоров на Tizen и webOS. В приложении можно выбрать фильм или сериал по настроению и продолжить просмотр с того места, где остановились.",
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

export function getFeaturedProjects(list: Project[]) {
  return list
    .filter((project): project is Project & { featuredOrder: number } => project.featuredOrder !== undefined)
    .sort((a, b) => a.featuredOrder - b.featuredOrder);
}
