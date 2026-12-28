import { readFile, readdir, writeFile } from "node:fs/promises";

// Preload only the two Inter subsets used above the fold, with Next's hashed URLs.
const media = await readdir("out/_next/static/media");
const fonts = media.filter((file) => /^inter-(cyrillic|latin)-wght-normal\..+\.woff2$/.test(file));
if (fonts.length !== 2) throw new Error("Could not find the Inter subsets in the export");

const link = fonts.map((file) =>
  `</_next/static/media/${file}>; rel=preload; as=font; type="font/woff2"; crossorigin`
).join(", ");
const pages = (await readdir("out/projects")).filter((name) => name.endsWith(".html"));
const paths = ["/", "/projects", ...pages.map((page) => `/projects/${page.slice(0, -5)}`)];
const headers = await readFile("public/_headers", "utf8");
await writeFile("out/_headers", headers + paths.map((path) => `\n${path}\n  Link: ${link}\n`).join(""));
