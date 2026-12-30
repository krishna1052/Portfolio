# Portfolio

The personal site of Krishna Chaitanya Sharma P D, AI Engineer. It is a static single page built with React, TypeScript, Vite, Tailwind CSS and Motion, and hosted on GitHub Pages.

## Run it locally

You need Node.js 22 or later.

```sh
npm install
npm run dev
```

Open <http://localhost:5173/Portfolio/>. The `/Portfolio/` part matters, because the site runs under the same path as it does on GitHub Pages.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run typecheck` | Checks types |
| `npm run build` | Checks types and builds the site into `dist/` |
| `npm run preview` | Serves the production build at <http://localhost:4173/Portfolio/> |

## Deploy to GitHub Pages

1. In the repository on GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**. You only do this once.
2. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
3. The site appears at <https://krishna1052.github.io/Portfolio/>.

The workflow reads the site address from the Pages settings, so renaming the repository or adding a custom domain needs no code change. For a local build at a different path, set `BASE_PATH` and `SITE_ORIGIN`:

```sh
BASE_PATH=/ SITE_ORIGIN=https://example.com npm run build
```

## Update the content

All the text lives in `src/content/`. The components contain none of it.

| File | Contents |
|---|---|
| `person.ts` | Name, contact details, links, introduction, page title and description |
| `experience.ts` | Roles and the work in each |
| `projects.ts` | Case studies, results and architecture diagrams |
| `skills.ts` | Skills, and the projects each one links to |
| `recognition.ts` | Speaking, hackathons, education and courses |

To update the resume, replace `public/Krishna_Chaitanya_Sharma_Resume.pdf` and keep the file name.

To change a diagram, edit its `nodes` and `edges` in `projects.ts`. `at` places a node on the wide grid as `[column, row]`, `atNarrow` places it on the two-column mobile grid, and `step` sets when it lights up.

## How it is organised

```
src/
  content/              All text and data, with types
  components/
    sections/           One component per page section
    work/               The three case studies and their charts
    ui/                 Shared pieces, including the diagram engine and hero search
  hooks/                Media query and active section
  index.css             Design tokens (colours, type, easing) and base styles
index.html, 404.html    Page shells; metadata is filled in at build time
vite.config.ts          Base path and metadata
```

- The hero visual is a real nearest-neighbour search over generated points. It draws only while something is moving.
- `FlowDiagram` draws every architecture diagram from data, with separate layouts for wide and narrow screens.
- The `theme-paper` class swaps the colour tokens for the off-white case study.
- All motion respects the visitor's reduced-motion setting.
