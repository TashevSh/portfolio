import { build } from "esbuild";

await build({
  entryPoints: ["admin/editor.tsx"],
  outfile: "out/admin/editor.js",
  bundle: true,
  minify: true,
  jsx: "automatic",
  target: "es2022",
  loader: { ".woff2": "file" },
  assetNames: "font-[hash]",
  legalComments: "none",
});
