import type { MetadataRoute } from "next";
import { courses } from "@/lib/courseLabs";
import { tracks } from "@/lib/labs";
import { technologies, internships } from "@/lib/company";
import { landings } from "@/lib/landing";

const SITE = "https://www.kongua2technologies.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = [
    "/", "/llms.txt", "/about", "/technologies", "/training", "/internships", "/internships/apply", "/workshops", "/collaborations", "/corporate-training", "/projects", "/services", "/team", "/contact",
    ...landings.map((l) => `/${l.slug}`), ...technologies.map((t) => `/technologies/${t.slug}`), ...internships.map((i) => `/internships/${i.slug}`),
    "/courses", "/labs", "/programmes", "/verify", "/privacy", "/terms",
    ...courses.flatMap((c) => [`/courses/${c.slug}`, ...c.labs.map((l) => `/courses/${c.slug}/${l.lab}`)]),
    ...tracks.flatMap((t) => [`/labs/${t.slug}`, ...t.labs.map((l) => `/labs/${t.slug}/${l.id}`)]),
  ];
  return urls.map((u) => ({ url: `${SITE}${u}`, changeFrequency: u === "/" ? "weekly" : "monthly", priority: u === "/" ? 1 : 0.6 }));
}
