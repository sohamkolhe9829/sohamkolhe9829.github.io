# Soham Kolhe — Developer Portfolio

Personal freelance developer portfolio built with React 19, Vite, Tailwind CSS 4, Lucide React, and Framer Motion.

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Deployment:** GitHub Pages via GitHub Actions

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Checks

```bash
npm run lint
npm run build
npm run preview
```

## Data-Driven Content

All portfolio content is centralized under `src/data/`:

- `src/data/profile.js` — Hero copy, bio, stats, achievements, contact links
- `src/data/projects.js` — Featured case studies and additional projects
- `src/data/experience.js` — Professional experience timeline
- `src/data/skills.js` — Core mobile/backend stack and secondary native iOS skills
- `src/data/services.js` — Freelance services and development process steps

To add a new project, append an entry to `src/data/projects.js` and place its image in `public/images/`.

## GitHub Pages Deployment

The repository includes `.github/workflows/deploy.yml`, which builds `dist/` and deploys to GitHub Pages using official GitHub Actions (`actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`).

In GitHub repository **Settings → Pages → Build and deployment**, ensure **Source** is set to **GitHub Actions** before pushing to `main`.
