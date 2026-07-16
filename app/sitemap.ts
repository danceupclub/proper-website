import type { MetadataRoute } from "next";
import { services } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://proper.de";
  const pages = ["", "/leistungen", "/qualitaet", "/nachhaltigkeit", "/unternehmen", "/unternehmensgeschichte", "/ansprechpartner", "/einsatzgebiete", "/karriere", "/angebot-anfordern", "/kontakt", "/impressum", "/datenschutz", "/cookie-richtlinie", "/hinweisgeber"];
  return [...pages.map((url) => ({ url: `${base}${url}`, lastModified: new Date(), changeFrequency: url === "" ? "weekly" as const : "monthly" as const, priority: url === "" ? 1 : .7 })), ...services.map((service) => ({ url: `${base}/leistungen/${service.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: .8 }))];
}
