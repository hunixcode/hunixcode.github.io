import type { L10n, Lang } from "./site";

export interface Project {
  slug: string;
  title: string;
  kind: "app" | "lab" | "contribution" | "site";
  featured: boolean;
  summary: L10n;
  body: Record<Lang, string[]>;
  tags: string[];
  repoUrl?: string;
  url?: string;
  role?: L10n;
  downloads?: boolean;
}

export const projects: Project[] = [
  {
    slug: "mocha",
    title: "Mocha Suite",
    kind: "app",
    featured: true,
    summary: {
      en: "An open-source privacy suite that runs on a self-hosted Supabase instance, with a password manager, an authenticator app, and a subscription manager.",
      fr: "Une suite open source dédiée à la confidentialité, hébergée sur sa propre instance Supabase, avec un gestionnaire de mots de passe, une application d’authentification et un gestionnaire d’abonnements.",
    },
    body: {
      en: [
        "Mocha Suite is an open-source privacy suite that runs on a self-hosted Supabase instance.",
        "It brings together a password manager, an authenticator app, and a subscription manager.",
      ],
      fr: [
        "Mocha Suite est une suite open source dédiée à la confidentialité qui fonctionne sur une instance Supabase auto-hébergée.",
        "Elle regroupe un gestionnaire de mots de passe, une application d’authentification et un gestionnaire d’abonnements.",
      ],
    },
    tags: ["desktop", "supabase", "privacy"],
    repoUrl: "https://github.com/hunixcode/mocha",
    downloads: true,
  },
  {
    slug: "soundtrail",
    title: "Soundtrail",
    kind: "app",
    featured: true,
    summary: {
      en: "An open-source Android app with an equalizer, a music player, and playback speed controls.",
      fr: "Une application Android open source qui réunit un égaliseur, un lecteur de musique et un réglage de la vitesse de lecture.",
    },
    body: {
      en: [
        "Soundtrail is an open-source music player for Android.",
        "It includes an equalizer and lets you adjust playback speed.",
      ],
      fr: [
        "Soundtrail est un lecteur de musique open source pour Android.",
        "Il comprend un égaliseur et permet de régler la vitesse de lecture.",
      ],
    },
    tags: ["android", "audio"],
    repoUrl: "https://github.com/hunixcode/soundtrail",
    downloads: true,
  },
  {
    slug: "lattelab",
    title: "Latte Lab",
    kind: "lab",
    featured: true,
    summary: {
      en: "A personal security operations home lab with a honeypot, an attacker machine, and an open-source dashboard for log monitoring and alert triage.",
      fr: "Un laboratoire personnel de supervision de la sécurité avec un pot de miel, une machine d’attaque et un tableau de bord open source pour surveiller les journaux et trier les alertes.",
    },
    body: {
      en: [
        "Latte Lab is a personal security operations home lab with a honeypot and an attacker machine.",
        "An open-source dashboard is used to monitor logs and triage alerts.",
      ],
      fr: [
        "Latte Lab est un laboratoire personnel de supervision de la sécurité qui comprend un pot de miel et une machine d’attaque.",
        "Un tableau de bord open source permet de surveiller les journaux et de trier les alertes.",
      ],
    },
    tags: ["security", "siem", "home lab"],
    repoUrl: "https://github.com/hunixcode/lattelab",
  },
  {
    slug: "horizon",
    title: "Horizon",
    kind: "contribution",
    featured: false,
    summary: {
      en: "An open-source native Rust rewrite of a Java game client, checked for parity with the original client.",
      fr: "Une réécriture native et open source en Rust d’un client de jeu Java, dont le comportement est vérifié par rapport au client d’origine.",
    },
    body: {
      en: [
        "Horizon rewrites a Java game client in native Rust as an open-source project.",
        "Its behavior is checked against the original, unmodified client.",
      ],
      fr: [
        "Horizon est un projet open source qui réécrit un client de jeu Java en Rust natif.",
        "Son comportement est comparé à celui du client d’origine, sans modifications.",
      ],
    },
    tags: ["rust", "game engine", "open source"],
    url: "https://playhorizon.dev",
    role: { en: "Contributor", fr: "Contributeur" },
  },
  {
    slug: "hunixcode",
    title: "hunixcode",
    kind: "site",
    featured: false,
    summary: {
      en: "This bilingual portfolio is a static Astro site with no tracking.",
      fr: "Ce portfolio bilingue est un site statique Astro sans suivi des visiteurs.",
    },
    body: {
      en: [
        "This portfolio is built with Astro and served as a static site.",
        "It’s available in English and French and uses no visitor tracking.",
      ],
      fr: [
        "Ce portfolio est réalisé avec Astro et publié sous forme de site statique.",
        "Il est disponible en anglais et en français et ne suit pas ses visiteurs.",
      ],
    },
    tags: ["astro", "i18n", "static"],
    repoUrl: "https://github.com/hunixcode/hunixcode.github.io",
  },
];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
