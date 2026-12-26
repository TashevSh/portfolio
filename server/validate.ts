import { z } from "zod";
import { defaults, type Content } from "../src/shared/content/model";

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max)
    .regex(/^[^<>\p{Cc}]+$/u);
const label = line(48);
const heading = line(120);
const text = z
  .string()
  .trim()
  .min(1)
  .max(4000)
  .refine((value) => !/[<>\p{Cc}]/u.test(value.replace(/[\r\n\t]/g, "")));
const https = z
  .string()
  .trim()
  .max(2048)
  .regex(/^https:\/\/[^\s\\<>]+$/i)
  .refine((value) => {
    if (!URL.canParse(value)) return false;
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  });

const home = z.strictObject({
  nameFirstLine: label,
  nameSecondLine: label,
  role: heading,
  location: heading,
  projectCta: label,
  featuredTitle: heading,
  allProjectsCta: label,
  aboutTitle: heading,
  brief: text,
  about: text,
  stackTitle: heading,
  experienceFirstLine: heading,
  experienceSecondLine: heading,
  downloadCv: label,
  contactsTitle: heading,
  backToTop: label,
  email: z.string().trim().max(254).pipe(z.email()),
  phone: z
    .string()
    .trim()
    .max(32)
    .regex(/^\+?[\d ()-]+$/)
    .refine((value) => /^\d{7,15}$/.test(value.replace(/\D/g, ""))),
  github: https.refine((value) => URL.canParse(value) && new URL(value).host === "github.com"),
  navHome: label,
  navProjects: label,
  navAbout: label,
  navExperience: label,
  navContacts: label,
  navCv: label,
  catalogTitle: heading,
  allFilter: label,
  websiteFilter: label,
  systemFilter: label,
  projectLink: label,
  development: label,
  myRole: label,
  projectStack: label,
  nextProject: label,
  visitSite: label,
  records: z
    .array(
      z.strictObject({
        organization: heading,
        period: heading,
        position: heading,
        highlights: z.array(text).max(30).optional(),
        info: text.optional(),
      }),
    )
    .min(1)
    .max(20),
});

const id = z.enum(defaults.projects.map((project) => project.id));
const size = z.strictObject({ width: z.int().positive(), height: z.int().positive() });
const link = z.strictObject({ href: https, label, buttonLabel: label.optional() });
const common = {
  id,
  title: heading,
  category: heading,
  description: text,
  alt: line(500),
  featuredOrder: z.int().min(1).max(defaults.projects.length).optional(),
  preview: z.enum(["logo", "screenshot", "portrait"]).optional(),
  imageSize: size.optional(),
};
const project = z.discriminatedUnion("kind", [
  z.strictObject({
    ...common,
    kind: z.literal("website"),
    detail: text,
    links: z
      .tuple([link], link)
      .refine((links) => links.length <= 5)
      .optional(),
  }),
  z.strictObject({ ...common, kind: z.literal("system"), links: z.array(link).max(5).optional() }),
]);
const study = z.strictObject({
  role: heading,
  intro: text,
  stack: z
    .array(line(64))
    .min(1)
    .max(30)
    .refine((items) => new Set(items).size === items.length),
  chapters: z
    .array(
      z.strictObject({
        title: heading,
        text,
        image: size
          .partial()
          .extend({ src: line(256), alt: line(500), side: z.enum(["left", "right"]).optional() })
          .optional(),
      }),
    )
    .min(1)
    .max(30),
});
const schema = z.strictObject({
  home,
  projects: z.array(project).length(defaults.projects.length),
  studies: z.record(id, study),
});

function invalidField(path: PropertyKey[]) {
  if (path.includes("email")) return "Проверьте адрес электронной почты.";
  if (path.includes("phone")) return "Проверьте номер телефона.";
  if (path.includes("github")) return "Укажите ссылку на профиль https://github.com/.";
  if (path.includes("href")) return "Ссылка на проект должна начинаться с https://.";
  if (path.includes("stack")) return "Укажите от 1 до 30 технологий без повторений.";
  if (path.includes("side")) return "Проверьте положение изображения в разделе проекта.";
  if (path[0] === "home") return "Проверьте заполнение полей главной страницы.";
  if (path[0] === "projects") return "Проверьте заполнение карточек проектов.";
  if (path[0] === "studies") return "Проверьте заполнение страниц проектов.";
  return "Неверный формат данных.";
}

export function validateContent(input: unknown): Content {
  const result = schema.safeParse(input);
  if (!result.success) throw new Error(invalidField(result.error.issues[0].path));
  const { projects, studies } = result.data;
  const positions = projects.flatMap(({ featuredOrder }) => featuredOrder ?? []);
  if (new Set(positions).size !== positions.length) {
    throw new Error("Места в избранных проектах не должны повторяться.");
  }

  // Routes and images are fixed by the static build. Their order, captions and placement can change.
  for (const original of defaults.projects) {
    const item = projects.find((entry) => entry.id === original.id);
    if (
      !item ||
      item.kind !== original.kind ||
      item.preview !== original.preview ||
      item.imageSize?.width !== original.imageSize?.width ||
      item.imageSize?.height !== original.imageSize?.height
    ) {
      throw new Error("Нельзя менять состав проектов, их типы или обложки.");
    }
    const originals = defaults.studies[item.id].chapters;
    for (const { image } of studies[item.id].chapters) {
      if (!image) continue;
      const source = originals.find((chapter) => chapter.image?.src === image.src)?.image;
      if (!source || source.width !== image.width || source.height !== image.height) {
        throw new Error("Выберите изображение из галереи этого проекта.");
      }
    }
  }
  return result.data;
}
