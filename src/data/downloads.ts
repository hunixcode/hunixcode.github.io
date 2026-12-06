/**
 * Apps shown in the downloads gallery. Each `repo` (under GITHUB_USER) is
 * queried for its latest GitHub release; apps without a release or without
 * assets are hidden, so an entry can be added before the first release ships.
 *
 * Name assets "<Os>-<file>" (Linux-, MacOS-, Windows-, Android-) to group them
 * by platform; `.apk` files are recognised as Android without a prefix.
 */

import type { ImageMetadata } from "astro";
import type { L10n } from "./site";
import mochaLogo from "../assets/apps/mocha.svg";
import soundtrailLogo from "../assets/apps/soundtrail.png";

export interface DownloadApp {
  repo: string;
  title: string;
  description: L10n;
  /** Square app icon, shown alone in the gallery tile */
  logo: ImageMetadata;
}

export const downloadApps: DownloadApp[] = [
  {
    repo: "mocha",
    title: "Mocha Suite",
    description: {
      en: "Self-hosted privacy suite: password manager, authenticator and subscription manager",
      fr: "Suite auto-hébergée dédiée à la confidentialité : gestionnaire de mots de passe, application d’authentification et gestionnaire d’abonnements",
    },
    logo: mochaLogo,
  },
  {
    repo: "soundtrail",
    title: "Soundtrail",
    description: {
      en: "Open-source Android equalizer, music player and speed changer",
      fr: "Égaliseur, lecteur de musique et réglage de la vitesse de lecture pour Android, en open source",
    },
    logo: soundtrailLogo,
  },
];
