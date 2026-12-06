export const GITHUB_USER = "hunixcode";

export type Lang = "en" | "fr";
export type L10n = Record<Lang, string>;

export const site = {
  name: "hunixcode",
  logo: "hx",
  avatar: `https://github.com/${GITHUB_USER}.png`,
  contactEmail: "dylan.peterano@pm.me",
  // shortcut: no English CV yet, so EN serves the French PDF; set en to "/resume-en.pdf" once public/resume-en.pdf exists.
  resume: { en: "/resume-fr.pdf", fr: "/resume-fr.pdf" } as L10n,
};

export const org = {
  name: "org-helix",
  github: "https://github.com/org-helix",
  url: "https://openhelix.dev",
};

export const socials = [
  { label: "GitHub", href: `https://github.com/${GITHUB_USER}` },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hauani" },
  { label: "TryHackMe", href: `https://tryhackme.com/p/${GITHUB_USER}` },
  { label: "Buy me a coffee", href: "https://buymeacoffee.com/hauani" },
];
