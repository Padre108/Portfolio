# Portfolio Website

Minimalist personal portfolio. pnpm + Turborepo monorepo.

- `apps/web` – React + TypeScript + Vite site (the only deployable app)
- `packages/ui` – shared React components and `styles.css` (`@portfolio/ui`)
- `packages/content` – profile, projects and GitHub stats (`@portfolio/content`)
- `packages/config` – shared tsconfig (`@portfolio/config`)

```
pnpm install
pnpm dev        # http://localhost:5173, shows "to confirm" notes for unverified facts
pnpm build      # runs content#sync first, then builds apps/web/dist
pnpm typecheck
```

Motion uses GSAP + ScrollTrigger (`PageMotion` in `packages/ui/src/Motion.tsx`):
add `reveal-up`, `reveal-left`, `reveal-right`, or `stagger-parent` / `stagger-item` to any element.
Everything is visible by default, so reduced-motion visitors simply see the page.

Seasonal modes (`packages/ui/src/Seasonal.tsx`) switch on by date: Halloween (Oct 15 – Nov 1),
Christmas (Dec 1 – 26) and New Year (Dec 27 – Jan 6). Each adds particles, a hat on the photo, accent colors
and a click-to-play tune generated in the browser (`tunes.ts`, public-domain melodies, no audio files).
Preview one any time with `?season=halloween`, `?season=christmas`, `?season=newyear` or `?season=off`.

## Editing content

- **Profile, skills, education:** `packages/content/src/profile.ts`.
- **Colors:** the pastel palette (`--lavender`, `--mint`, `--peach`, `--sky`, `--butter`) is at the top of
  `packages/ui/src/styles.css`, with a dark-mode set below it.
- **Projects:** `packages/content/src/projects.ts`. Set `repo: "owner/name"` to pull live GitHub
  stats (language, stars, last update). Set `live` for a demo link, `year`, `role`, `stack`, and
  `highlights` for a short "What I did" list.
  Remove items from `confirm` as you verify them; those notes only show in `pnpm dev`.
- **Screenshots:** put `<slug>.webp` in `apps/web/public/projects/` and set
  `image: "/projects/<slug>.webp"` on the project. Projects without one show an animated SVG
  illustration from `packages/ui/src/ProjectArt.tsx`.
- **Teaser video:** put a short, compressed `.mp4` (aim for under ~10 MB; GitHub rejects files over 100 MB)
  in the same folder and set `video`. It plays muted, looping, only while on screen; `image` is its poster.
- **Résumé / LinkedIn:** add `resume.pdf` to `apps/web/public/` and set `links.resume: "/resume.pdf"`;
  set `links.linkedin` to your profile URL.

## GitHub stats

`pnpm --filter @portfolio/content sync` fetches each project's repo from the GitHub API and writes
`packages/content/src/generated/github.json` (committed). Turbo runs it before every `build`. If the API
fails (offline, rate limit) the previous snapshot is kept and the build still passes. Set `GITHUB_TOKEN`
(read-only, public repos) to raise the rate limit.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo, set **Root Directory** to `apps/web`.
   Build/install commands come from `apps/web/vercel.json`.
3. Environment variables:
   - `ENABLE_EXPERIMENTAL_COREPACK=1` so Vercel uses the pnpm version in `package.json`'s `packageManager`.
   - `GITHUB_TOKEN` (optional) for GitHub stats.
4. Node.js version: 22.x (Project Settings → Build and Deployment).
5. Optional: `npx turbo login && npx turbo link` to share the Turbo remote cache with Vercel.
