import type { ImageMetadata } from "astro";
import type { L10n } from "./site";
import { projects } from "./projects";
import { labs } from "./labs";
import { downloadApps } from "./downloads";
import releases from "./releases.json";

export type Category = "projects" | "labs" | "contributions";
export interface Item {
  slug: string;
  title: string;
  category: Category;
  kind: "app" | "lab" | "contribution" | "site";
  desc: L10n;
  tags: string[];
  logo?: ImageMetadata;
  source?: string;
  website?: string;
  download?: string;
}

type Release = { html_url: string; assets: { name: string }[] };
const release = (slug: string) => (releases as Record<string, Release | undefined>)[slug];

/** Everything shown on /portfolio: own projects and contributions, then labs (Latte Lab is listed once, as a lab). */
export const items: Item[] = [
  ...projects.filter((p) => p.kind !== "lab").map((p): Item => ({
    slug: p.slug,
    title: p.title,
    category: p.kind === "contribution" ? "contributions" : "projects",
    kind: p.kind,
    desc: p.summary,
    tags: p.tags,
    logo: downloadApps.find((a) => a.repo === p.slug)?.logo,
    source: p.repoUrl,
    website: p.url,
    download: release(p.slug)?.html_url,
  })),
  ...labs.map((l): Item => ({
    slug: l.slug,
    title: l.title,
    category: "labs",
    kind: "lab",
    desc: l.summary,
    tags: l.tags,
    website: l.href,
  })),
];

/** Real numbers for the About page, all derived from the data above. */
const OS = /^(linux|macos|windows|android)-/i;
const platforms = new Set(
  Object.values(releases as Record<string, Release>).flatMap((r) =>
    r.assets.map((a) => OS.exec(a.name)?.[1].toLowerCase() ?? (/\.apk$/i.test(a.name) ? "android" : "other")),
  ),
);
platforms.delete("other");

export const stats = {
  projects: projects.filter((p) => p.kind !== "contribution").length,
  releases: Object.keys(releases).length,
  platforms: platforms.size,
  labs: labs.length,
};
