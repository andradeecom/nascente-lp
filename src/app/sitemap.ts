import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { SITE_ORIGIN } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    ["", "/privacy", "/terms", "/delete-account"].map((path) => ({ url: `${SITE_ORIGIN}/${locale}${path}` }))
  );
}
