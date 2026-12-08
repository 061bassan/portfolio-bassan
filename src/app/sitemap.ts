import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

const languages = { "pt-BR": `${profile.siteUrl}/pt`, en: `${profile.siteUrl}/en` };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.siteUrl}/pt`, alternates: { languages } },
    { url: `${profile.siteUrl}/en`, alternates: { languages } },
  ];
}
