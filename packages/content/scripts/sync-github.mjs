// Refresh src/generated/github.json with stats for every `repo: "owner/name"` in src/projects.ts.
// Never fails the build: on any error the previous entry for that repo is kept.
// Optional env GITHUB_TOKEN raises the API rate limit (60/h -> 5000/h).
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outFile = resolve(root, "src/generated/github.json");
const source = readFileSync(resolve(root, "src/projects.ts"), "utf8");
const repos = [...new Set([...source.matchAll(/\brepo:\s*["']([\w.-]+\/[\w.-]+)["']/g)].map((m) => m[1]))];

let previous = {};
try {
  previous = JSON.parse(readFileSync(outFile, "utf8"));
} catch {}

const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-build" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const next = {};
for (const repo of repos) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, { headers, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const r = await res.json();
    next[repo] = {
      url: r.html_url,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
    };
  } catch (err) {
    console.warn(`[sync-github] ${repo}: ${err.message}; keeping previous data`);
    if (previous[repo]) next[repo] = previous[repo];
  }
}

const json = JSON.stringify(next, null, 2) + "\n";
if (json !== JSON.stringify(previous, null, 2) + "\n") writeFileSync(outFile, json);
console.log(`[sync-github] ${Object.keys(next).length}/${repos.length} repos in snapshot`);
