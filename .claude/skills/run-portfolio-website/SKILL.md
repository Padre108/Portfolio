---
name: run-portfolio-website
description: Run, start, build, typecheck or screenshot the portfolio website monorepo (pnpm + Turborepo, apps/web React/Vite). Use when asked to launch the site, check it renders, or take a screenshot.
---

# Run the portfolio website

Monorepo root = the unit; all paths below are relative to it. `apps/web` is the only runnable app;
it imports `@portfolio/content` and `@portfolio/ui` from `packages/`.

## Prerequisites
- Node 22, a working pnpm 12 (see Gotchas), and Chrome or Edge (the driver uses it headless).
- `pnpm install` once (esbuild's build script is already approved via `allowBuilds` in `pnpm-workspace.yaml`).

## Run (agent path)
One command starts Vite on port 5199, asserts the rendered DOM contains the name, skills and
education, screenshots the page, and stops the server:

```bash
node .claude/skills/run-portfolio-website/driver.mjs "$PWD/portfolio-screenshot.png"
```

Expected output: `DOM ok: ...` then `screenshot: <path>`. Open the PNG and look at it: it should show
the name heading, the Projects list (with orange "to confirm" dev notes, since this is the dev server),
Skills and Education. Set `BROWSER=<path>` to use another Chromium.

Project stats come from the committed snapshot `packages/content/src/generated/github.json`;
`pnpm --filter @portfolio/content sync` refreshes it (Turbo runs it before every build).

## Build / typecheck
```bash
export PATH="/c/npm-global:$PATH"   # working pnpm first, see Gotchas
pnpm typecheck
pnpm build
```

## Run (human path)
`pnpm dev` from the root, then open http://localhost:5173. It blocks until Ctrl-C.

## Gotchas
- `pnpm` on this machine resolves to a broken Corepack shim or the Bun `pnpm.exe`. A working one is
  at `C:\npm-global\pnpm.cmd` (`npm install -g pnpm`). Turbo spawns `pnpm run` internally, so the
  working one must be first on PATH, not just invoked by full path.
- The driver runs `apps/web/node_modules/vite/bin/vite.js` with node directly, so it needs no pnpm at all.
- pnpm 12 fails install with `ERR_PNPM_IGNORED_BUILDS` for esbuild unless it is in `allowBuilds`.
- Headless Chrome prints `Missing value path for key Software\Google\Chrome\Extensions...` errors;
  harmless.
- Screenshot needs `--virtual-time-budget` or React may not have rendered yet; the driver sets it.

## Troubleshooting
- `Cannot find module ...corepack\v1\pnpm\12.23.0\bin\pnpm.cjs` -> PATH fix above.
- `Ignored build scripts: esbuild` -> `pnpm approve-builds --all`.
- `dev server did not start` -> port 5199 is in use; free it or edit `PORT` in the driver.
