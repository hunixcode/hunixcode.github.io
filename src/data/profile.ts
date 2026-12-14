import type { L10n, Lang } from "./site";

export const profile: {
  first: string;
  last: string;
  fullName: string;
  role: L10n;
  availability: L10n;
  location: L10n;
  degree: L10n;
  school: string;
  lead: L10n;
  bio: Record<Lang, string[]>;
  areas: { title: L10n; tag: L10n; desc: L10n }[];
  inspirations: { art: "climber" | "vagabond"; title: string; original: string; author: string; years: string; note: L10n }[];
} = {
  first: "hunix",
  last: "code",
  fullName: "Dylan PETERANO",
  role: { en: "Cloud and security student", fr: "Étudiant en cloud et sécurité" },
  availability: { en: "Open to internships", fr: "Ouvert aux stages" },
  location: { en: "Tahiti, French Polynesia", fr: "Tahiti, Polynésie française" },
  degree: { en: "BSc Computer Science, year 3", fr: "Licence 3 Informatique" },
  school: "Université de la Polynésie française",
  lead: {
    en: "I’m a third-year computer science student in Tahiti specialising in cloud engineering and cybersecurity, and I put what I learn into practice through open-source apps and hands-on labs.",
    fr: "Étudiant en troisième année de licence informatique à Tahiti, je me spécialise en ingénierie cloud et en cybersécurité, et je mets ces connaissances en pratique dans des projets open source et des labs d’entraînement.",
  },
  bio: {
    en: [
      "I study at the Université de la Polynésie française and build open-source apps such as Mocha Suite and Soundtrail. I use AI to draft code and take responsibility for the architecture, testing, code review and maintenance.",
      "I practise cybersecurity through TryHackMe and Latte Lab, my personal security operations lab. I also maintain org-helix, an open-source organisation that develops native tools for offline use without ads or tracking.",
    ],
    fr: [
      "J’étudie à l’Université de la Polynésie française et je développe des applications open source comme Mocha Suite et Soundtrail. L’IA produit les premières versions du code et je prends en charge l’architecture, les tests, la revue de code et la maintenance.",
      "Je m’entraîne à la cybersécurité sur TryHackMe et dans Latte Lab, mon laboratoire personnel de supervision de la sécurité. Je maintiens aussi org-helix, une organisation open source qui développe des outils natifs utilisables hors ligne, sans publicité ni suivi.",
    ],
  },
  areas: [
    {
      title: { en: "Cloud engineering", fr: "Ingénierie cloud" },
      tag: { en: "Cloud", fr: "Cloud" },
      desc: {
        en: "I work with self-hosted backends, including the Supabase instance behind Mocha Suite, which brings password management, authentication and subscription management together in a privacy suite.",
        fr: "Je travaille sur des services auto-hébergés, notamment l’instance Supabase de Mocha Suite, qui réunit la gestion des mots de passe, l’authentification et la gestion des abonnements.",
      },
    },
    {
      title: { en: "Cybersecurity", fr: "Cybersécurité" },
      tag: { en: "Security", fr: "Sécurité" },
      desc: {
        en: "I train with hands-on exercises on TryHackMe and use Latte Lab, my personal security operations lab, to practise monitoring logs and triaging alerts.",
        fr: "Je m’entraîne avec les exercices pratiques de TryHackMe et j’utilise Latte Lab, mon laboratoire personnel, pour apprendre à surveiller les journaux et à trier les alertes.",
      },
    },
    {
      title: { en: "AI-driven development", fr: "Développement assisté par l’IA" },
      tag: { en: "Workflow", fr: "Méthode" },
      desc: {
        en: "I use AI to draft code for open-source apps. I make the architectural decisions, review the generated code, test the applications and handle ongoing maintenance.",
        fr: "J’utilise l’IA pour rédiger les premières versions du code de mes applications open source. Je décide de l’architecture, je relis le code et j’assure les tests et la maintenance.",
      },
    },
    {
      title: { en: "Open source", fr: "Open source" },
      tag: { en: "Community", fr: "Communauté" },
      desc: {
        en: "I maintain org-helix, which builds open-source native tools for everyday use that work offline without ads or tracking, and I also contribute to Horizon.",
        fr: "Je maintiens org-helix, qui développe des outils natifs et open source pour tous les usages, utilisables hors ligne sans publicité ni suivi. Je contribue aussi à Horizon.",
      },
    },
  ],  inspirations: [
    {
      art: "climber",
      title: "The Climber",
      original: "孤高の人",
      author: "Shin’ichi Sakamoto",
      years: "2007–2011",
      note: {
        en: "Buntaro Mori climbs alone and in silence, all the way to the unclimbed east face of K2.",
        fr: "Buntaro Mori grimpe seul et en silence, jusqu’à la face est du K2, encore jamais gravie.",
      },
    },
    {
      art: "vagabond",
      title: "Vagabond",
      original: "バガボンド",
      author: "Takehiko Inoue",
      years: "1998–",
      note: {
        en: "Miyamoto Musashi’s long road from brawler to swordsman, drawn in brush and ink.",
        fr: "Le long chemin de Miyamoto Musashi, de la bagarre à la voie du sabre, à l’encre et au pinceau.",
      },
    },
  ],
};
