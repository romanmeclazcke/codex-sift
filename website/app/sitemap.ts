import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, SITE_URL).href;
  const guides = ["", "/setup"].flatMap((suffix) => {
    const en = url(`/guides/en${suffix}`);
    const es = url(`/guides/es${suffix}`);
    const languages = { en, es, "x-default": en };
    return [en, es].map((loc) => ({ url: loc, alternates: { languages } }));
  });
  return [
    ...["/", "/benchmark", "/compare"].map((path) => ({ url: url(path) })),
    ...guides,
  ];
}
