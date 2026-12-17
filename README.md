<div align="center">
  <img src="./public/favicon.svg" width="72" alt="hx" />
  <h1>hunixcode.</h1>
  <p><code>CLOUD · CYBERSECURITY · OPEN SOURCE</code></p>
  <p>My portfolio, in English and French. Dark only, greyscale with one light-blue accent.</p>
  <p>
    <a href="https://hunixcode.github.io"><b>hunixcode.github.io</b></a> ·
    <a href="https://hunixcode.github.io/fr/">Version française</a> ·
    <a href="https://github.com/org-helix">org-helix ↗</a>
  </p>
</div>

<p align="center">
  <img src="./docs/screenshots/about.png" alt="About page: profile card, sidebar navigation and main panel over the pixel-art horizon" />
</p>

## 01 · Pages.

Every page exists in English at `/…` and in French at `/fr/…`.

| Route | Content |
| --- | --- |
| `/` | About: profile, figures counted from the data, areas of work |
| `/portfolio/` | Projects, labs and contributions, filterable without JavaScript |
| `/resume/` | Education, open-source work, competencies, tools, CV download |
| `/journey/` | Timeline of milestones, grouped by year |
| `/contact/` | Contact details and a form that opens your own mail app (no backend) |

<table>
  <tr>
    <td width="50%"><img src="./docs/screenshots/portfolio.png" alt="Portfolio page with filter chips and project cards" /></td>
    <td width="50%"><img src="./docs/screenshots/resume.png" alt="Resume page with numbered sections" /></td>
  </tr>
  <tr>
    <td><code>/portfolio/</code></td>
    <td><code>/resume/</code></td>
  </tr>
  <tr>
    <td><img src="./docs/screenshots/journey.png" alt="Journey page timeline" /></td>
    <td align="center"><img src="./docs/screenshots/mobile-fr.png" width="220" alt="French About page on a phone" /></td>
  </tr>
  <tr>
    <td><code>/journey/</code></td>
    <td><code>/fr/</code> on a phone</td>
  </tr>
</table>

## 02 · Design.

The art direction comes from [openhelix.dev](https://openhelix.dev), my organisation's site, reduced to greys.

- **Colour.** Neutral greys only (R = G = B), from `#050505` to white, plus one accent, `#7cc4fa`, kept for the title dot, the status light, focus rings and the active page.
- **Type.** Bricolage Grotesque for titles, Geist for text, Geist Mono for labels and figures. Self-hosted, no Google Fonts.
- **Background.** A pixel-art horizon on a canvas: ridges, a striped sun, stars and meteors, dithered with a 4×4 Bayer matrix, tinted towards the accent near the sky. It runs at 10 frames per second, 20 while scrolling, pauses off-screen and stays still with `prefers-reduced-motion`. The fade is baked into its pixels: no CSS blur or mask sits on or over it, since the browser would redo it on every frame.
- **Layout.** A console: profile card on top, sidebar navigation, main panel. On phones the sidebar becomes an icon bar.

Tokens live in `src/styles/tokens.css`, font faces in `src/styles/fonts.css`.

## 03 · Run it.

Use a current Node.js LTS release with npm.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # refresh releases, astro check, build to dist/
npm run preview   # serve dist/
npm test          # i18n helpers
```

`npm run build` first snapshots the GitHub releases of my apps into `src/data/releases.json`. Run `npm run releases` to refresh them on their own.

## 04 · Edit.

| What | Where |
| --- | --- |
| Profile, bio, areas | `src/data/profile.ts` |
| Projects and labs | `src/data/projects.ts`, `src/data/labs.ts` |
| Resume | `src/data/resume.ts` |
| Journey | `src/data/journey.ts` |
| Links, email, CV paths | `src/data/site.ts` |
| Interface strings | `src/i18n/en.ts`, `src/i18n/fr.ts` |
| CVs | `public/resume-en.pdf`, `public/resume-fr.pdf` |
| CV sources | `cv/resume-en.html`, `cv/resume-fr.html`, printed to PDF from Chrome (no margins, background graphics on) |

Facts are written once, with `{ en, fr }` for any text. `fr.ts` is typed against `en.ts`, so a missing translation fails the build.

## 05 · Deploy.

```bash
npm run deploy
```

This builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves at [hunixcode.github.io](https://hunixcode.github.io).
