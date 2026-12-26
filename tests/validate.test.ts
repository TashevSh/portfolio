import assert from "node:assert/strict";
import test from "node:test";
import { validateContent } from "../server/validate";
import { defaults, type Content } from "../src/shared/content/model";

function rejects(update: (data: Content) => void) {
  const input = structuredClone(defaults);
  update(input);
  assert.throws(
    () => validateContent(input),
    (error) => error instanceof Error && /[а-я]/i.test(error.message) && !error.message.includes("UNTRUSTED"),
  );
}

test("accepts the whole current portfolio and independent project ordering", () => {
  const data = validateContent(defaults);
  assert.deepEqual(data, defaults);
  data.projects.reverse();
  delete data.projects.find(({ id }) => id === "iccu")!.featuredOrder;
  data.studies.splay.chapters[0].image!.alt = "Экран телевизора";
  data.studies.splay.chapters.reverse();
  data.studies.splay.chapters.push({ title: "Ещё один раздел", text: "Текст раздела." });
  data.home.records.push({ organization: "Новая компания", period: "2026", position: "Разработчик" });
  assert.deepEqual(validateContent(data), data);
});

test("chapter images accept independent left and right placements or no override", () => {
  const data = structuredClone(defaults);
  const chapters = data.studies.splay.chapters;
  chapters[0].image!.side = "right";
  chapters[1].image!.side = "left";
  delete chapters[2].image!.side;
  assert.deepEqual(validateContent(data), data);

  for (const side of ["center", "auto", null, 1]) {
    rejects((input) => {
      Object.assign(input.studies.splay.chapters[0].image!, { side });
    });
  }
});

test("validates required fields and rejects unknown structure, long labels and raw markup", () => {
  rejects((data) => {
    data.home.navHome = "  ";
  });
  rejects((data) => {
    data.home.navHome = "a".repeat(49);
  });
  rejects((data) => {
    data.home.records[0].highlights = ["<b>UNTRUSTED</b>"];
  });
  rejects((data) => {
    data.studies.splay.chapters = [];
  });
  rejects((data) => {
    data.studies.splay.stack = ["React", "React"];
  });
  rejects((data) => {
    Reflect.deleteProperty(data.studies, "iccu");
  });
  rejects((data) => {
    Object.assign(data.home, { UNTRUSTED: "extra field" });
  });
  rejects((data) => {
    Object.assign(data.studies, { UNTRUSTED: data.studies.splay });
  });
});

test("keeps the set of IDs, project types, covers and per-project media fixed", () => {
  rejects((data) => {
    data.projects.pop();
  });
  rejects((data) => {
    data.projects[1] = data.projects[0];
    delete data.projects[0].featuredOrder;
  });
  rejects((data) => {
    data.projects[1].kind = "website";
  });
  rejects((data) => {
    data.projects[0].preview = "portrait";
  });
  rejects((data) => {
    data.projects.at(-1)!.imageSize!.width += 10;
  });
  rejects((data) => {
    data.studies.splay.chapters[0].image!.width = 12;
  });
  rejects((data) => {
    data.studies.splay.chapters[0].image = data.studies.iccu.chapters[0].image;
  });
  rejects((data) => {
    data.projects[0].featuredOrder = data.projects[1].featuredOrder;
  });
  rejects((data) => {
    data.projects[0].featuredOrder = data.projects.length + 1;
  });
});

test("checks all contact fields and the scheme of every project URL", () => {
  rejects((data) => {
    data.home.email = "UNTRUSTED";
  });
  rejects((data) => {
    data.home.phone = "+100";
  });
  rejects((data) => {
    data.home.github = "https://github.com.example.org";
  });
  rejects((data) => {
    data.home.github = "http://github.com/user";
  });
  for (const href of ["http://example.org", "/relative", "javascript:UNTRUSTED", "https://me@example.org"]) {
    rejects((data) => {
      data.projects[0].links![1].href = href;
    });
  }
});
