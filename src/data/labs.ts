import type { L10n } from "./site";

export interface Lab {
  slug: string;
  title: string;
  platform: string;
  href: string;
  tags: string[];
  summary: L10n;
}

export const labs: Lab[] = [
  {
    slug: "lattelab",
    title: "Latte Lab",
    platform: "Home lab",
    href: "https://github.com/hunixcode/lattelab",
    tags: ["security", "siem", "blue team"],
    summary: {
      en: "A personal security operations lab with a honeypot, an attacker machine, and an open-source dashboard for log monitoring and alert triage.",
      fr: "Un laboratoire personnel de supervision de la sécurité avec un pot de miel, une machine d’attaque et un tableau de bord open source pour surveiller les journaux et trier les alertes.",
    },
  },
  {
    slug: "tryhackme",
    title: "TryHackMe",
    platform: "TryHackMe",
    href: "https://tryhackme.com/p/hunixcode",
    tags: ["offensive", "ctf", "training"],
    summary: {
      en: "Guided rooms and CTF-style training paths to practise offensive and defensive security.",
      fr: "Des exercices guidés et des parcours de type CTF pour pratiquer la cybersécurité offensive et défensive.",
    },
  },
];
