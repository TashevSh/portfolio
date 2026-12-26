import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronsUpDown,
  Eye,
  Home,
  LayoutList,
  LogOut,
  Menu,
  Monitor,
  RotateCcw,
  Search,
  Smartphone,
  X,
} from "lucide-react";
import type { Content } from "../src/shared/content/model";
import { groups, PageFields, ProjectFields, type Edit } from "./fields";
import "./editor.css";

type Version = { revision: number; content: Content };

async function request(version?: Version): Promise<Version> {
  const response = await fetch(
    "/admin/content",
    version
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(version),
        }
      : { cache: "no-store" },
  );
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || "Не удалось сохранить изменения.");
  return body;
}

function Preview({
  data,
  path,
  anchor,
  close,
}: {
  data: Content;
  path: string;
  anchor: string;
  close: () => void;
}) {
  const [mobile, setMobile] = useState(() => matchMedia("(max-width: 620px)").matches);
  const frame = useRef<HTMLIFrameElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const viewport = mobile ? 390 : 1250;
  const scale = Math.min(1, width / viewport);
  const visible = width > 0;
  useEffect(() => {
    const measure = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    measure.observe(container.current!);
    return () => measure.disconnect();
  }, []);
  useEffect(() => {
    function send() {
      frame.current?.contentWindow?.postMessage({ type: "portfolio:preview", content: data }, location.origin);
    }
    function receive(event: MessageEvent) {
      if (
        event.origin === location.origin &&
        event.source === frame.current?.contentWindow &&
        event.data?.type === "portfolio:ready"
      )
        send();
    }
    window.addEventListener("message", receive);
    send();
    return () => window.removeEventListener("message", receive);
  }, [data]);
  useEffect(() => {
    if (!visible) return;
    const f = frame.current!;
    function scroll() {
      const doc = f.contentDocument;
      const target = anchor ? doc?.getElementById(anchor) : null;
      const view = f.contentWindow;
      if (!view || !doc) return;
      const offset =
        target && anchor.startsWith("chapter-") ? Math.max(0, (view.innerHeight - target.offsetHeight) / 2) : 0;
      const top = target ? target.getBoundingClientRect().top + view.scrollY - offset : 0;
      view.scrollTo({ top, behavior: "instant" });
    }
    f.addEventListener("load", scroll);
    scroll();
    return () => f.removeEventListener("load", scroll);
  }, [anchor, path, mobile, visible]);
  const height = mobile ? 800 : 980;
  return (
    <div className="preview">
      <div className="previewTop">
        <span>Предпросмотр</span>
        <button
          title="Компьютер"
          aria-label="Компьютер"
          aria-pressed={!mobile}
          onClick={() => setMobile(false)}
        >
          <Monitor />
        </button>
        <button title="Телефон" aria-label="Телефон" aria-pressed={mobile} onClick={() => setMobile(true)}>
          <Smartphone />
        </button>
        <button className="mobileOnly" aria-label="Закрыть просмотр" onClick={close}>
          <X />
        </button>
      </div>
      <div className="stage" ref={container}>
        <div className="screen" style={{ width: viewport * scale, height: height * scale }}>
          <iframe
            title="Предпросмотр страницы"
            ref={frame}
            src={path + "?preview=1"}
            width={viewport}
            height={height}
            style={{ transform: "scale(" + scale + ")" }}
          />
        </div>
      </div>
      <a
        className="published"
        href={path + (anchor ? "#" + anchor : "")}
        target="_blank"
        rel="noopener noreferrer"
      >
        Открыть на сайте <ArrowUpRight />
      </a>
    </div>
  );
}

const homeKeys = ["hero", "about", "featured", "experience", "contacts", "nav"];
function Editor({ initial }: { initial: Version }) {
  const [base, setBase] = useState(initial);
  const [data, setData] = useState(initial.content);
  const [page, setPage] = useState("hero");
  const [details, setDetails] = useState(false);
  const [chapterAnchor, setChapterAnchor] = useState("");
  const [query, setQuery] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const dirty = data !== base.content;
  const index = data.projects.findIndex((p) => p.id === page);
  const project = data.projects[index];
  const path =
    project && details
      ? "/projects/" + page
      : page === "labels"
        ? "/projects/splay"
        : page === "catalog" || project
          ? "/projects"
          : "/";
  const anchor = project ? (details ? chapterAnchor : "card-" + project.id) : groups[page].anchor;
  const title = project ? project.title : groups[page].title;
  const edit: Edit = (change) => {
    setMessage("");
    setData((prev) => {
      const draft = structuredClone(prev);
      change(draft);
      return draft;
    });
  };
  function choose(key: string) {
    setPage(key);
    setDetails(false);
    setChapterAnchor("");
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function reset() {
    if (!confirm("Отменить все неопубликованные изменения?")) return;
    setData(base.content);
    setMessage("");
  }
  useEffect(() => {
    function leave(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    if (dirty) window.addEventListener("beforeunload", leave);
    return () => window.removeEventListener("beforeunload", leave);
  }, [dirty]);
  useEffect(() => {
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDrawer(false);
        setPreview(false);
      }
    }
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  async function save() {
    if (!dirty || busy) return;
    setBusy(true);
    try {
      const saved = await request({ revision: base.revision, content: data });
      setBase(saved);
      setData(saved.content);
      setMessage("Опубликовано");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Ошибка сохранения. Повторите попытку.");
    } finally {
      setBusy(false);
    }
  }
  const filtered = data.projects.filter((p) => p.title.toLowerCase().includes(query.toLowerCase().trim()));
  const link = (key: string) => (
    <button key={key} aria-current={page === key ? "page" : undefined} onClick={() => choose(key)}>
      {groups[key].title}
    </button>
  );
  return (
    <div className="workspace">
      {drawer && <button className="shade" aria-label="Закрыть меню" onClick={() => setDrawer(false)} />}
      <aside className={drawer ? "open" : ""}>
        <div className="brand">
          <b>&gt;_</b>tashev.uz
          <button aria-label="Закрыть" className="mobileOnly" onClick={() => setDrawer(false)}>
            <X />
          </button>
        </div>
        <nav>
          <h2>
            <Home /> Главная
          </h2>
          {homeKeys.map(link)}
          <h2>
            <LayoutList /> Проекты
          </h2>
          {link("catalog")}
          {link("labels")}
          <label className="search">
            <Search />
            <input
              type="search"
              placeholder="Найти проект"
              aria-label="Найти проект"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {filtered.map((p) => (
            <button key={p.id} onClick={() => choose(p.id)} aria-current={page === p.id ? "page" : undefined}>
              <img src={`/projects/${p.id}.webp`} alt="" width="34" height="23" />
              <span>{p.title || p.id}</span>
            </button>
          ))}
          {!filtered.length && <p>Нет совпадений</p>}
        </nav>
        <form method="post" action="/admin/logout">
          <button type="submit">
            <LogOut />
            Выйти
          </button>
        </form>
      </aside>
      <div className="panel">
        <header>
          <button className="mobileOnly" aria-label="Открыть меню" onClick={() => setDrawer(true)}>
            <Menu />
          </button>
          <span className="crumb">
            {homeKeys.includes(page) ? "Главная" : "Проекты"} <span>/</span> {title}
          </span>
          <span role="status" className={"status " + (dirty ? "dirty" : "")}>
            {dirty ? "Есть изменения" : message || "На сайте"}
          </span>
          <button
            title="Отменить все изменения"
            aria-label="Отменить все изменения"
            disabled={!dirty || busy}
            onClick={reset}
          >
            <RotateCcw />
          </button>
          <button
            title="Предпросмотр"
            className="mobileOnly"
            aria-label="Предпросмотр"
            onClick={() => setPreview(true)}
          >
            <Eye />
          </button>
          <button className="primary" onClick={save} disabled={!dirty || busy}>
            <Check />
            {busy ? "Сохранение…" : "Опубликовать"}
          </button>
        </header>
        {message && dirty && (
          <div className="error" role="alert">
            {message}
            {message.includes("заново") && (
              <a target="_blank" rel="noopener noreferrer" href="/admin">
                {" "}
                Открыть вход
              </a>
            )}
            <button aria-label="Закрыть подсказку" onClick={() => setMessage("")}>
              <X />
            </button>
          </div>
        )}
        <main>
          <div className="form">
            <button className="sectionMenu" onClick={() => setDrawer(true)}>
              <ChevronsUpDown />
              {homeKeys.includes(page) ? "Главная" : "Проекты"}
            </button>
            <h1>{title || "Название проекта"}</h1>
            {project && (
              <div className="tabs">
                <button aria-pressed={!details} onClick={() => setDetails(false)}>
                  Карточка
                </button>
                <button aria-pressed={details} onClick={() => setDetails(true)}>
                  Страница проекта
                </button>
              </div>
            )}
            <fieldset disabled={busy} key={page}>
              {project ? (
                <ProjectFields
                  data={data}
                  edit={edit}
                  index={index}
                  details={details}
                  previewChapter={(i) => setChapterAnchor(`chapter-${i + 1}`)}
                />
              ) : (
                <PageFields data={data} edit={edit} group={page} />
              )}
            </fieldset>
          </div>
          <div className={"view" + (preview ? " visible" : "")}>
            <Preview data={data} path={path} anchor={anchor} close={() => setPreview(false)} />
          </div>
        </main>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById("editor")!);
request()
  .then((version) => root.render(<Editor initial={version} />))
  .catch(() => {
    root.render(
      <p className="failure">
        Не удалось загрузить редактор. <a href="/admin">Повторить вход</a>
      </p>,
    );
  });
