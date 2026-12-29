// Curling game entry: the playable game lives in game/index.html (static, offline).
// This file documents the deliverable layout for Node 22 runtimes.
import { existsSync } from "node:fs";
const required = ["game/index.html", "screenshots/game-demo.png", "README.md"];
for (const f of required) {
  console.log(f, existsSync(new URL(f, import.meta.url)) ? "ok" : "missing");
}
console.log("Open game/index.html in a desktop browser to play.");
