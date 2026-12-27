import type { StaticImageData } from "next/image";
import studioPhone828 from "@/public/img/art/hero-sculpture-phone-828.avif";
import studioPhone1080 from "@/public/img/art/hero-sculpture-phone-1080.avif";
import studioPhone1400 from "@/public/img/art/hero-sculpture-phone-1400.avif";
import studioPhone1685 from "@/public/img/art/hero-sculpture-phone-1685.avif";
import studio1920 from "@/public/img/art/hero-sculpture-1920.webp";
import studio2560 from "@/public/img/art/hero-sculpture-2560.webp";
import studio3840 from "@/public/img/art/hero-sculpture-4k.webp";
import easyshramPhone828 from "@/public/img/art/easyshram-3d-phone-828.avif";
import easyshramPhone1080 from "@/public/img/art/easyshram-3d-phone-1080.avif";
import easyshramPhone1400 from "@/public/img/art/easyshram-3d-phone-1400.avif";
import easyshramPhone1685 from "@/public/img/art/easyshram-3d-phone-1685.avif";
import easyshram1920 from "@/public/img/art/easyshram-3d-1920.webp";
import easyshram2560 from "@/public/img/art/easyshram-3d-2560.webp";
import easyshram3840 from "@/public/img/art/easyshram-3d-4k.webp";
import squadsPhone828 from "@/public/img/art/global-squads-3d-phone-828.avif";
import squadsPhone1080 from "@/public/img/art/global-squads-3d-phone-1080.avif";
import squadsPhone1400 from "@/public/img/art/global-squads-3d-phone-1400.avif";
import squadsPhone1685 from "@/public/img/art/global-squads-3d-phone-1685.avif";
import squads1920 from "@/public/img/art/global-squads-3d-1920.webp";
import squads2560 from "@/public/img/art/global-squads-3d-2560.webp";
import squads3840 from "@/public/img/art/global-squads-3d-4k.webp";

/**
 * Hero pictures, already resized. Imported files get a permanent address that
 * Cloudflare keeps close to visitors; /_next/image is never cached there, which
 * made the hero wait on the server. Phones show only the middle of the 16:9 art,
 * so their files are cropped to 0.78 : 1.
 */
export const HERO_ART: Record<"studio" | "easyshram" | "squads", { phone: StaticImageData[]; wide: StaticImageData[] }> = {
  studio: {
    phone: [studioPhone828, studioPhone1080, studioPhone1400, studioPhone1685],
    wide: [studio1920, studio2560, studio3840],
  },
  easyshram: {
    phone: [easyshramPhone828, easyshramPhone1080, easyshramPhone1400, easyshramPhone1685],
    wide: [easyshram1920, easyshram2560, easyshram3840],
  },
  squads: {
    phone: [squadsPhone828, squadsPhone1080, squadsPhone1400, squadsPhone1685],
    wide: [squads1920, squads2560, squads3840],
  },
};

export const srcSet = (files: StaticImageData[]) => files.map((f) => `${f.src} ${f.width}w`).join(", ");
