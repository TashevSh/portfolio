import {
  siCss, siDjango, siGit, siHtml5, siJavascript, siMongodb, siNextdotjs,
  siNodedotjs, siNuxt, siPinia, siPostgresql, siPython, siReact, siReactquery,
  siTailwindcss, siTypescript, siVuedotjs,
} from "simple-icons";

export const technologies = [
  { ...siReact, href: "https://react.dev/" },
  { ...siNextdotjs, href: "https://nextjs.org/" },
  { ...siTypescript, href: "https://www.typescriptlang.org/" },
  { ...siNodedotjs, href: "https://nodejs.org/" },
  { ...siVuedotjs, href: "https://vuejs.org/" },
  { ...siNuxt, href: "https://nuxt.com/" },
  { ...siTailwindcss, href: "https://tailwindcss.com/" },
  { ...siGit, href: "https://git-scm.com/" },
  { slug: "docker", title: "Docker", hex: "6172FF", href: "https://www.docker.com/" },
  { ...siPython, href: "https://www.python.org/" },
  { ...siJavascript, href: "https://developer.mozilla.org/ru/docs/Web/JavaScript" },
  { ...siHtml5, title: "HTML", href: "https://developer.mozilla.org/ru/docs/Web/HTML" },
  { ...siCss, href: "https://developer.mozilla.org/ru/docs/Web/CSS" },
  { slug: "zustand", title: "Zustand", hex: "C28B60", href: "https://zustand.docs.pmnd.rs/" },
  { ...siPinia, href: "https://pinia.vuejs.org/" },
  { ...siReactquery, title: "TanStack Query", href: "https://tanstack.com/query/latest" },
  { slug: "express", title: "Express.js", hex: "0A0A0A", href: "https://expressjs.com/" },
  { ...siPostgresql, href: "https://www.postgresql.org/" },
  { ...siMongodb, href: "https://www.mongodb.com/" },
  { ...siDjango, href: "https://www.djangoproject.com/" },
];
