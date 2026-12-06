<div align="center">
    <img src="./assets/badge.png" height="200">
    <h1>hunixcode</h1>
    <p>My bilingual portfolio, built with Astro and TypeScript.</p>
    <img src="https://img.shields.io/github/repo-size/hunixcode/hunixcode.github.io" />
    <img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/hunixcode/hunixcode.github.io">
</div>

# Overview

Astro builds the portfolio as a static site. English is served at `/` and French at `/fr/`.

## Quickstart

Use a current Node.js LTS release with npm. From the repository root, install the dependencies and start the development server.

```bash
npm install
npm run dev
```

Place `resume-en.pdf` and `resume-fr.pdf` in `public/` so the résumé links work in both languages.

## Build

Run `npm run build` to refresh the GitHub release snapshot, check the Astro project, and generate the static site in `dist/`. Run `npm run preview` to preview the build locally.

## Deploy

Rename the GitHub repository to `hunixcode.github.io` for the site at `https://hunixcode.github.io`. In the repository’s **Settings → Pages**, set the source to **Deploy from a branch** and select the `gh-pages` branch and `/ (root)` once the first deploy creates the branch.

```bash
npm run deploy
```

This builds the site and publishes `dist/` to the `gh-pages` branch.

## Pages

Every page exists in English (`/…`) and French (`/fr/…`), inside a console layout: profile card on top, sidebar navigation, main panel.

- `/` About: profile, real figures derived from the data (projects, releases, platforms, labs), areas of work
- `/portfolio/` Projects, labs and contributions, filterable without JavaScript
- `/resume/` Education, open-source work, competencies, tools, CV downloads
- `/journey/` Timeline of milestones (`src/data/journey.ts`)
- `/contact/` Contact details and a form that opens the visitor's own mail app (no backend)

Content lives in `src/data/` (facts, bilingual) and `src/i18n/` (interface strings). Release links are snapshotted at build time; run `npm run releases` to refresh them.
