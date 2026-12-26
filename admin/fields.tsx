import { ArrowDown, ArrowLeftRight, ArrowUp, PanelLeft, PanelRight, Plus, Star, Trash2, X } from "lucide-react";
import type { Content } from "../src/shared/content/model";
import { getFeaturedProjects, type Project } from "../src/entities/project/model/projects";

export type Edit = (change: (draft: Content) => void) => void;
type Props = { data: Content; edit: Edit };
type Key = Exclude<keyof Content["home"], "records">;
type Group = { title: string; anchor: string; fields: [Key, string][] };

export const groups: Record<string, Group> = {
  hero: {
    title: "Первый экран",
    anchor: "home",
    fields: [
      ["nameFirstLine", "Имя · первая строка"],
      ["nameSecondLine", "Вторая строка"],
      ["role", "Специализация"],
      ["location", "Город и страна"],
      ["projectCta", "Кнопка проектов"],
    ],
  },
  about: {
    title: "Обо мне",
    anchor: "about",
    fields: [
      ["aboutTitle", "Заголовок"],
      ["brief", "Вступление"],
      ["about", "Описание"],
      ["stackTitle", "Заголовок стека"],
    ],
  },
  featured: {
    title: "Избранные проекты",
    anchor: "work",
    fields: [
      ["featuredTitle", "Заголовок"],
      ["allProjectsCta", "Кнопка каталога"],
    ],
  },
  experience: {
    title: "Опыт и образование",
    anchor: "experience",
    fields: [
      ["experienceFirstLine", "Заголовок · первая строка"],
      ["experienceSecondLine", "Вторая строка"],
      ["downloadCv", "Кнопка резюме"],
    ],
  },
  contacts: {
    title: "Контакты",
    anchor: "contacts",
    fields: [
      ["contactsTitle", "Заголовок"],
      ["email", "Почта"],
      ["phone", "Телефон"],
      ["github", "Профиль GitHub"],
      ["backToTop", "Ссылка наверх"],
    ],
  },
  nav: {
    title: "Меню",
    anchor: "home",
    fields: [
      ["navHome", "Главная"],
      ["navProjects", "Проекты"],
      ["navAbout", "Обо мне"],
      ["navExperience", "Опыт"],
      ["navContacts", "Контакты"],
      ["navCv", "Резюме"],
    ],
  },
  catalog: {
    title: "Каталог проектов",
    anchor: "",
    fields: [
      ["catalogTitle", "Заголовок каталога"],
      ["projectLink", "Ссылка на проект"],
      ["allFilter", "Фильтр всех проектов"],
      ["websiteFilter", "Фильтр сайтов"],
      ["systemFilter", "Фильтр систем и приложений"],
    ],
  },
  labels: {
    title: "Страницы проектов",
    anchor: "",
    fields: [
      ["development", "Кнопка описания"],
      ["visitSite", "Кнопка перехода на сайт"],
      ["myRole", "Заголовок роли"],
      ["projectStack", "Заголовок стека"],
      ["nextProject", "Ссылка на следующий проект"],
    ],
  },
};

function Field({
  label,
  value,
  change,
  lines = 0,
  hint,
  limit,
}: {
  label: string;
  value: string;
  change: (value: string) => void;
  lines?: number;
  hint?: string;
  limit?: number;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {lines ? (
        <textarea
          rows={lines}
          maxLength={limit ?? 4000}
          value={value}
          onChange={(e) => change(e.target.value)}
        />
      ) : (
        <input
          value={value}
          placeholder={hint}
          maxLength={limit ?? 120}
          onChange={(e) => change(e.target.value)}
        />
      )}
    </label>
  );
}

function shift<T>(list: T[], from: number, step: number) {
  const to = from + step;
  if (to >= 0 && to < list.length) [list[from], list[to]] = [list[to], list[from]];
}

function Order({
  index,
  total,
  move,
  remove,
}: {
  index: number;
  total: number;
  move: (by: number) => void;
  remove?: () => void;
}) {
  return (
    <span className="order">
      <button title="Выше" aria-label="Выше" disabled={!index} onClick={() => move(-1)}>
        <ArrowUp />
      </button>
      <button title="Ниже" aria-label="Ниже" disabled={index === total - 1} onClick={() => move(1)}>
        <ArrowDown />
      </button>
      {remove && (
        <button className="remove" title="Удалить" aria-label="Удалить" onClick={remove}>
          <Trash2 />
        </button>
      )}
    </span>
  );
}

function removeFeatured(draft: Content, id: Project["id"]) {
  const project = draft.projects.find((p) => p.id === id)!;
  delete project.featuredOrder;
  const rest = getFeaturedProjects(draft.projects);
  rest.forEach((p, i) => (p.featuredOrder = i + 1));
}

function ProjectOrder({ data, edit, favorites }: Props & { favorites: boolean }) {
  const list = favorites ? getFeaturedProjects(data.projects) : data.projects;
  return (
    <section>
      <h3>{favorites ? "На главной" : "Порядок в каталоге"}</h3>
      {list.map(({ id, title }, index) => (
        <div className="item" key={id}>
          <span className="number">{index + 1}</span>
          <img width="52" height="34" src={`/projects/${id}.webp`} alt="" />
          <span className="itemName">{title}</span>
          <Order
            index={index}
            total={list.length}
            move={(step) =>
              edit((d) => {
                if (!favorites) return shift(d.projects, index, step);
                const selected = getFeaturedProjects(d.projects);
                shift(selected, index, step);
                selected.forEach((p, i) => (p.featuredOrder = i + 1));
              })
            }
            remove={favorites ? () => edit((d) => removeFeatured(d, id)) : undefined}
          />
        </div>
      ))}
      {favorites && list.length < data.projects.length && (
        <label className="field">
          <span>Добавить в избранные</span>
          <select
            value=""
            onChange={(event) => {
              const id = event.target.value;
              if (id)
                edit((d) => {
                  d.projects.find((p) => p.id === id)!.featuredOrder = list.length + 1;
                });
            }}
          >
            <option value="">Выберите проект</option>
            {data.projects
              .filter((p) => !p.featuredOrder)
              .map((p) => (
                <option value={p.id} key={p.id}>
                  {p.title}
                </option>
              ))}
          </select>
        </label>
      )}
    </section>
  );
}

function Experience({ data, edit }: Props) {
  const { records } = data.home;
  return (
    <>
      {records.map((record, i) => {
        const update = (change: (entry: typeof record) => void) => edit((d) => change(d.home.records[i]));
        return (
          <section key={i}>
            <div className="subhead">
              <h3>{record.organization || "Новая запись"}</h3>
              <Order
                index={i}
                total={records.length}
                move={(step) => edit((d) => shift(d.home.records, i, step))}
                remove={records.length > 1 ? () => edit((d) => d.home.records.splice(i, 1)) : undefined}
              />
            </div>
            <Field
              label="Организация"
              value={record.organization}
              change={(v) => update((r) => (r.organization = v))}
            />
            <Field label="Период" value={record.period} change={(v) => update((r) => (r.period = v))} />
            <Field
              label="Должность или программа"
              value={record.position}
              change={(v) => update((r) => (r.position = v))}
            />
            <Field
              label="Описание (необязательно)"
              lines={3}
              value={record.info ?? ""}
              change={(v) =>
                update((r) => {
                  if (v) r.info = v;
                  else delete r.info;
                })
              }
            />
            {record.highlights?.map((line, j) => (
              <div className="line" key={j}>
                <Field
                  label={`Пункт ${j + 1}`}
                  lines={3}
                  value={line}
                  change={(v) => update((r) => (r.highlights![j] = v))}
                />
                <button
                  className="remove"
                  aria-label="Удалить пункт"
                  onClick={() => update((r) => r.highlights!.splice(j, 1))}
                >
                  <X />
                </button>
              </div>
            ))}
            <button className="add" onClick={() => update((r) => (r.highlights ??= []).push(""))}>
              <Plus />
              Добавить пункт
            </button>
          </section>
        );
      })}
      <button
        className="add"
        onClick={() => edit((d) => d.home.records.push({ organization: "", period: "", position: "" }))}
      >
        <Plus />
        Добавить запись
      </button>
    </>
  );
}

export function PageFields({ data, edit, group }: Props & { group: string }) {
  const fields = groups[group].fields;
  return (
    <>
      <div className={group === "hero" || group === "experience" ? "paired" : ""}>
        {fields.map(([key, label]) => (
          <Field
            key={key}
            label={label}
            value={data.home[key]}
            limit={key === "email" ? 254 : key === "github" ? 2048 : undefined}
            lines={key === "brief" ? 3 : key === "about" ? 6 : 0}
            change={(v) => edit((d) => (d.home[key] = v))}
          />
        ))}
      </div>
      {group === "experience" && <Experience data={data} edit={edit} />}
      {(group === "catalog" || group === "featured") && (
        <ProjectOrder data={data} edit={edit} favorites={group === "featured"} />
      )}
    </>
  );
}

const imagePositions = [
  { side: "auto", label: "Авто", Icon: ArrowLeftRight },
  { side: "left", label: "Слева", Icon: PanelLeft },
  { side: "right", label: "Справа", Icon: PanelRight },
] as const;

type ProjectFieldsProps = Props & {
  index: number;
  details: boolean;
  previewChapter: (index: number) => void;
};

export function ProjectFields({ data, edit, index, details, previewChapter }: ProjectFieldsProps) {
  const item = data.projects[index];
  const study = data.studies[item.id];
  const card = (fn: (p: Project) => void) => edit((d) => fn(d.projects[index]));
  const page = (fn: (s: typeof study) => void) => edit((d) => fn(d.studies[item.id]));
  if (!details)
    return (
      <>
        <button
          className="favorite"
          aria-pressed={!!item.featuredOrder}
          onClick={() =>
            edit((d) => {
              if (item.featuredOrder) removeFeatured(d, item.id);
              else d.projects[index].featuredOrder = getFeaturedProjects(d.projects).length + 1;
            })
          }
        >
          <Star fill={item.featuredOrder ? "currentColor" : "none"} />
          {item.featuredOrder ? `На главной · № ${item.featuredOrder}` : "Добавить на главную"}
        </button>
        <Field label="Название проекта" value={item.title} change={(v) => card((p) => (p.title = v))} />
        <Field
          label="Подпись под названием"
          value={item.category}
          change={(v) => card((p) => (p.category = v))}
        />
        <Field
          label="Описание в каталоге"
          lines={5}
          value={item.description}
          change={(v) => card((p) => (p.description = v))}
        />
        {item.kind === "website" && (
          <Field
            label="Продолжение описания"
            lines={4}
            value={item.detail}
            change={(v) =>
              card((p) => {
                if (p.kind === "website") p.detail = v;
              })
            }
          />
        )}
        <Field label="Описание обложки" limit={500} value={item.alt} change={(v) => card((p) => (p.alt = v))} />
        {item.links?.map((link, i) => (
          <section key={i}>
            <h3>Ссылка {i + 1}</h3>
            <Field
              label="Адрес сайта"
              limit={2048}
              value={link.href}
              change={(v) => card((p) => (p.links![i].href = v))}
            />
            <Field
              label="Подпись в каталоге"
              limit={48}
              value={link.label}
              change={(v) => card((p) => (p.links![i].label = v))}
            />
            <Field
              label="Подпись на странице проекта"
              limit={48}
              hint={data.home.visitSite}
              value={link.buttonLabel ?? ""}
              change={(v) =>
                card((p) => {
                  if (v) p.links![i].buttonLabel = v;
                  else delete p.links![i].buttonLabel;
                })
              }
            />
          </section>
        ))}
      </>
    );
  return (
    <>
      <Field label="Моя роль" value={study.role} change={(v) => page((s) => (s.role = v))} />
      <Field label="Вступление" value={study.intro} lines={5} change={(v) => page((s) => (s.intro = v))} />
      <Field
        label="Технологии через запятую"
        lines={2}
        value={study.stack.join(",")}
        change={(v) => page((s) => (s.stack = v.split(",")))}
      />
      {study.chapters.map((chapter, i) => (
        <section key={i}>
          <div className="subhead">
            <h3>Раздел {i + 1}</h3>
            <Order
              index={i}
              total={study.chapters.length}
              move={(step) => page((s) => shift(s.chapters, i, step))}
              remove={study.chapters.length > 1 ? () => page((s) => s.chapters.splice(i, 1)) : undefined}
            />
          </div>
          <Field
            label="Заголовок"
            value={chapter.title}
            change={(v) => page((s) => (s.chapters[i].title = v))}
          />
          <Field
            label="Текст"
            lines={6}
            value={chapter.text}
            change={(v) => page((s) => (s.chapters[i].text = v))}
          />
          {chapter.image && (
            <>
              <div className="caption">
                <img loading="lazy" width="110" height="72" src={chapter.image.src} alt="" />
                <Field
                  label="Описание изображения"
                  limit={500}
                  lines={2}
                  value={chapter.image.alt}
                  change={(v) => page((s) => (s.chapters[i].image!.alt = v))}
                />
              </div>
              <fieldset className="imagePosition">
                <legend>Положение изображения на компьютере</legend>
                <div>
                  {imagePositions.map(({ side, label, Icon }) => (
                    <label key={side}>
                      <input
                        type="radio"
                        name={`image-side-${i}`}
                        value={side}
                        checked={(chapter.image?.side ?? "auto") === side}
                        onChange={() => {
                          page((s) => {
                            const image = s.chapters[i].image!;
                            if (side === "auto") delete image.side;
                            else image.side = side;
                          });
                          previewChapter(i);
                        }}
                      />
                      <Icon size={17} aria-hidden />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          )}
        </section>
      ))}
      <button className="add" onClick={() => page((s) => s.chapters.push({ title: "", text: "" }))}>
        <Plus />
        Добавить раздел
      </button>
    </>
  );
}
