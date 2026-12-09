// Launch apps/web (Vite) on a private port, assert the rendered DOM, screenshot it, stop.
// Usage (from repo root): node .claude/skills/run-portfolio-website/driver.mjs [out.png]
import { spawn, execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const PORT = 5199;
const URL = `http://localhost:${PORT}/`;
const out = resolve(process.argv[2] ?? "portfolio-screenshot.png");
const root = process.cwd();
const web = resolve(root, "apps/web");
const vite = resolve(web, "node_modules/vite/bin/vite.js");
if (!existsSync(vite)) throw new Error("Run `pnpm install` first (vite not found in apps/web/node_modules)");

const browsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/chromium", "/usr/bin/google-chrome",
];
const browser = process.env.BROWSER ?? browsers.find(existsSync);
if (!browser) throw new Error("No Chrome/Edge found; set BROWSER=<path>");

// Run vite directly with node: avoids the broken pnpm/corepack shims on this machine.
const server = spawn(process.execPath, [vite, "--port", String(PORT), "--strictPort"], { cwd: web, stdio: "ignore" });
const stop = () => { try { execFileSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" }); } catch { server.kill(); } };
process.on("exit", stop);

try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(URL)).ok) break; } catch {}
    if (i > 50) throw new Error("dev server did not start");
    await new Promise((r) => setTimeout(r, 200));
  }
  const flags = ["--headless=new", "--disable-gpu", "--no-sandbox", "--window-size=900,900", "--virtual-time-budget=5000"];
  const dom = execFileSync(browser, [...flags, "--dump-dom", URL], { encoding: "utf8" });
  for (const needle of ["John Patrick Gerona", "Software Engineering", "TrashTrek", "Central Philippine University", ">Projects</h2>"])
    if (!dom.includes(needle)) throw new Error(`rendered DOM is missing: ${needle}`);
  console.log("DOM ok: header, projects and education rendered from @portfolio/content");
  execFileSync(browser, [...flags, `--screenshot=${out}`, URL], { stdio: "ignore" });
  console.log("screenshot:", out);
} finally {
  stop();
}
