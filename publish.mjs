// Copies the built site to the repo root so GitHub Pages (which serves the root) shows it.
import { cpSync, rmSync, renameSync, existsSync } from "node:fs";
rmSync("assets", { recursive: true, force: true });
cpSync("dist/assets", "assets", { recursive: true });
cpSync("dist/site.html", "index.html");
console.log("Published build to index.html and assets/");
