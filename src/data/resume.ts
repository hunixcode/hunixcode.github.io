import type { L10n, Lang } from "./site";

export const resume: {
  lead: L10n;
  education: { when: L10n; title: L10n; org: string; desc: L10n }[];
  openSource: { title: string; org: L10n; when: L10n; bullets: Record<Lang, string[]>; tags: string[]; href: string }[];
  competencies: { title: L10n; items: Record<Lang, string[]> }[];
  tools: { title: L10n; items: string[] }[];
} = {
  lead: {
    en: "Third-year computer science student at the Université de la Polynésie française, specialising in cloud engineering and cybersecurity. I develop open-source applications and practise cybersecurity in hands-on labs.",
    fr: "Étudiant en troisième année de licence informatique à l’Université de la Polynésie française, je me spécialise en ingénierie cloud et en cybersécurité. Je développe des applications open source et je m’entraîne en laboratoire.",
  },
  education: [
    {
      when: { en: "Now", fr: "En cours" },
      title: { en: "BSc in Computer Science · Year 3", fr: "Licence 3 Informatique" },
      org: "Université de la Polynésie française",
      desc: {
        en: "Specialising in cloud engineering and cybersecurity in Tahiti.",
        fr: "Spécialisation en ingénierie cloud et en cybersécurité à Tahiti.",
      },
    },
  ],
  openSource: [
    {
      title: "org-helix",
      org: { en: "Maintainer", fr: "Mainteneur" },
      when: { en: "Ongoing", fr: "En cours" },
      bullets: {
        en: [
          "Maintain an open-source organisation that builds native tools for a range of uses.",
          "Develop tools that work offline and have no ads or tracking.",
        ],
        fr: [
          "Je maintiens une organisation open source qui crée des outils natifs pour différents usages.",
          "Je développe des outils utilisables hors ligne, sans publicité ni suivi.",
        ],
      },
      tags: ["Open source", "Native", "Offline"],
      href: "https://github.com/org-helix",
    },
    {
      title: "Horizon",
      org: { en: "Contributor", fr: "Contributeur" },
      when: { en: "Ongoing", fr: "En cours" },
      bullets: {
        en: [
          "Contribute to an open-source rewrite of a Java game client in native Rust.",
          "The project verifies that the rewrite behaves like the original client.",
        ],
        fr: [
          "Je contribue à la réécriture open source d’un client de jeu Java en Rust natif.",
          "Le projet vérifie que la réécriture reproduit le comportement du client d’origine.",
        ],
      },
      tags: ["Rust", "Java", "Open source"],
      href: "https://playhorizon.dev",
    },
    {
      title: "Mocha Suite",
      org: { en: "Author", fr: "Auteur" },
      when: { en: "2026", fr: "2026" },
      bullets: {
        en: [
          "Built a privacy suite that runs on a self-hosted Supabase instance.",
          "Combined a password manager, an authenticator and a subscription manager.",
          "Published desktop builds for Linux, macOS and Windows.",
        ],
        fr: [
          "J’ai créé une suite dédiée à la confidentialité qui fonctionne sur une instance Supabase auto-hébergée.",
          "J’y ai réuni un gestionnaire de mots de passe, une application d’authentification et un gestionnaire d’abonnements.",
          "J’ai publié des versions pour Linux, macOS et Windows.",
        ],
      },
      tags: ["Supabase", "Desktop"],
      href: "https://github.com/hunixcode/mocha",
    },
    {
      title: "Soundtrail",
      org: { en: "Author", fr: "Auteur" },
      when: { en: "2026", fr: "2026" },
      bullets: {
        en: [
          "Built an open-source music player for Android.",
          "Added an equalizer and playback speed controls.",
        ],
        fr: [
          "J’ai créé un lecteur de musique open source pour Android.",
          "J’y ai intégré un égaliseur et un réglage de la vitesse de lecture.",
        ],
      },
      tags: ["Android", "Audio", "Open source"],
      href: "https://github.com/hunixcode/soundtrail",
    },
    {
      title: "Latte Lab",
      org: { en: "Author", fr: "Auteur" },
      when: { en: "Ongoing", fr: "En cours" },
      bullets: {
        en: [
          "Set up a personal security operations lab with a honeypot and an attacker machine.",
          "Use an open-source dashboard to monitor logs and triage alerts.",
        ],
        fr: [
          "J’ai monté un laboratoire personnel de supervision de la sécurité avec un leurre (honeypot) et une machine d’attaque.",
          "J’utilise un tableau de bord open source pour surveiller les journaux et trier les alertes.",
        ],
      },
      tags: ["SOC", "SIEM", "Honeypots"],
      href: "https://github.com/hunixcode/lattelab",
    },
  ],
  competencies: [
    {
      title: { en: "Cloud", fr: "Cloud" },
      items: {
        en: ["Self-hosted backends", "Application integration with Supabase"],
        fr: ["Services auto-hébergés", "Intégration de Supabase aux applications"],
      },
    },
    {
      title: { en: "Security", fr: "Cybersécurité" },
      items: {
        en: ["Log monitoring", "Alert triage", "Hands-on security labs"],
        fr: ["Surveillance des journaux", "Tri des alertes", "Exercices pratiques de cybersécurité"],
      },
    },
    {
      title: { en: "Engineering practice", fr: "Pratiques de développement" },
      items: {
        en: ["Application architecture", "Review of AI-generated code", "Application testing", "Release management"],
        fr: ["Architecture applicative", "Revue du code généré par l’IA", "Tests applicatifs", "Gestion des versions publiées"],
      },
    },
  ],
  tools: [
    {
      title: { en: "Languages", fr: "Langages" },
      items: ["TypeScript", "JavaScript", "Java", "Rust"],
    },
    {
      title: { en: "Data & backend", fr: "Données et services côté serveur" },
      items: ["Supabase", "PostgreSQL", "MongoDB"],
    },
    {
      title: { en: "Security", fr: "Cybersécurité" },
      items: ["SIEM", "Honeypots", "TryHackMe"],
    },
    {
      title: { en: "Apps & web", fr: "Applications et web" },
      items: ["React", "Astro", "Android"],
    },
  ],
};
