import type { L10n, Lang } from "./site";

export interface Milestone {
  date: string; // YYYY-MM-DD
  text: L10n;
  href?: string;
}

function releaseMilestone(releaseName: string, date: string, href: string): Milestone {
  const text: Record<Lang, string> = {
    en: `Released ${releaseName}.`,
    fr: `Publication de ${releaseName}.`,
  };

  return { date, text, href };
}

export const journey: Milestone[] = [
  {
    date: "2026-12-05",
    text: {
      en: "Portfolio rebuilt with Astro, bilingual EN/FR, console layout.",
      fr: "Refonte du portfolio avec Astro, en anglais et en français, dans une interface de style console.",
    },
  },
  {
    date: "2026-11-13",
    text: {
      en: "Redesigned the portfolio in black and white with a day-to-night transition on scroll.",
      fr: "Refonte du portfolio en noir et blanc avec une transition du jour à la nuit au défilement.",
    },
  },
  {
    date: "2026-11-11",
    text: {
      en: "Adapted the full-screen layout for phones and tablets.",
      fr: "Adaptation de la mise en page plein écran aux téléphones et aux tablettes.",
    },
  },
  {
    date: "2026-11-11",
    text: {
      en: "Introduced the dusk redesign with a pixel-art sky and new navigation.",
      fr: "Refonte sur le thème du crépuscule avec un ciel en pixel art et une nouvelle navigation.",
    },
  },
  releaseMilestone("Soundtrail v1.0.1", "2026-11-04", "https://github.com/hunixcode/soundtrail/releases/tag/v1.0.1"),
  {
    date: "2026-10-29",
    text: {
      en: "Added a 3D background and a downloads gallery.",
      fr: "Ajout d’un arrière-plan en 3D et d’une galerie de téléchargements.",
    },
  },
  {
    date: "2026-07-26",
    text: {
      en: "Added a dedicated contact page.",
      fr: "Ajout d’une page de contact.",
    },
  },
  {
    date: "2026-07-25",
    text: {
      en: "Overhauled the portfolio’s visual design.",
      fr: "Refonte de l’identité visuelle du portfolio.",
    },
  },
  releaseMilestone("Mocha Suite v2.0", "2026-07-24", "https://github.com/hunixcode/mocha/releases/tag/v2.0"),
  {
    date: "2026-07-14",
    text: {
      en: "Improved the portfolio layout on mobile.",
      fr: "Amélioration de la mise en page du portfolio sur mobile.",
    },
  },
  {
    date: "2026-07-12",
    text: {
      en: "Redesigned the projects page.",
      fr: "Refonte de la page des projets.",
    },
  },
  {
    date: "2026-07-11",
    text: {
      en: "Added the portfolio’s first projects section.",
      fr: "Ajout de la première section consacrée aux projets.",
    },
  },
];
