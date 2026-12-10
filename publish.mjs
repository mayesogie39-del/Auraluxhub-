// Copies the built site to the repo root so GitHub Pages (which serves the root) shows it.
import { cpSync, rmSync, existsSync } from "node:fs";
rmSync("assets", { recursive: true, force: true });
rmSync("icons", { recursive: true, force: true });
rmSync("ui", { recursive: true, force: true });
cpSync("dist/assets", "assets", { recursive: true });
cpSync("dist/site.html", "index.html");
for (const f of ["manifest.webmanifest", "sw.js"]) if (existsSync(`dist/${f}`)) cpSync(`dist/${f}`, f);
if (existsSync("dist/icons")) cpSync("dist/icons", "icons", { recursive: true });
if (existsSync("dist/ui")) cpSync("dist/ui", "ui", { recursive: true });
console.log("Published build to index.html, assets/, icons/, manifest and sw.js");
