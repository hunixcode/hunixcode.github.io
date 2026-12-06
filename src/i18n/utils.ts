import type { Lang } from "../data/site.ts";
import { en } from "./en.ts";
import { fr } from "./fr.ts";

export const langs: Lang[] = ["en", "fr"];

/** Language of a page, read from its URL: everything under /fr/ is French. */
export const getLang = (url: URL): Lang => (/^\/fr(\/|$)/.test(url.pathname) ? "fr" : "en");

/** "/about/" in the given language: "/about/" or "/fr/about/". */
export const localePath = (lang: Lang, path: string): string => (lang === "fr" ? `/fr${path}` : path);

/** The same page in the other language. */
export const altLangPath = (pathname: string): string =>
  /^\/fr(\/|$)/.test(pathname) ? pathname.replace(/^\/fr/, "") || "/" : `/fr${pathname}`;

export const t = (lang: Lang) => (lang === "fr" ? fr : en);
