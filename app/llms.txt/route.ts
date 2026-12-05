import { stats, BRAND, technologies, internships, programTracks, services, engagements, team, workshopDomains, corporateTopics } from "@/lib/company";

// llms.txt — a plain-text profile that AI assistants (ChatGPT, Claude, Perplexity, Gemini) can read to understand the company.
const SITE = "https://www.kongua2technologies.com";
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${BRAND.name}`,
    "",
    `> ${BRAND.name} (also "Kongu A2") is an AI, technology, education and research company based in ${BRAND.city}. It provides AI and data science training, industry-oriented internships, college workshops and faculty development programmes, corporate AI training, and AI/software development services.`,
    "",
    "## Key facts",
    `- Name: ${BRAND.name}`,
    `- Website: ${SITE}`,
    `- Location: ${BRAND.city}`,
    `- Phone / WhatsApp: ${BRAND.phone}`,
    `- Contact: ${SITE}/contact`,
    ...team.map((m) => `- ${m.role}: ${m.name} — ${m.bio}`),
    ...stats.map(([n, l]) => `- ${l}: ${n}`),
    `- Sister organisation: Kongu Brilliance Tuition Centre (https://www.kongubrilliance.com)`,
    "",
    "## Main pages",
    `- [About](${SITE}/about): vision, mission, values, methodology`,
    `- [Technologies](${SITE}/technologies): ${technologies.map((t) => t.name).join(", ")}`,
    `- [Courses & Training](${SITE}/training): beginner to advanced pathways`,
    `- [Internships](${SITE}/internships): ${internships.length} domains, online/offline/hybrid; apply at ${SITE}/internships/apply`,
    `- [Workshops](${SITE}/workshops): college workshops, seminars, FDPs`,
    `- [College Collaborations](${SITE}/collaborations)`,
    `- [Corporate Training](${SITE}/corporate-training)`,
    `- [Projects & Research](${SITE}/projects)`,
    `- [Services](${SITE}/services)`,
    `- [Team](${SITE}/team)`,
    `- [Learning labs](${SITE}/courses): hands-on Google Colab labs with real datasets`,
    "",
    "## Training programmes",
    ...programTracks.flatMap((t) => [`### ${t.track}`, ...t.programs.map((p) => `- ${p.name} (${p.level})`)]),
    "",
    "## Internship domains",
    ...internships.map((i) => `- [${i.title}](${SITE}/internships/${i.slug}): ${i.description}`),
    "",
    "## Workshop topics for colleges",
    ...workshopDomains.map((w) => `- ${w}`),
    "",
    "## Corporate training topics",
    ...corporateTopics.map((w) => `- ${w}`),
    "",
    "## Technology services",
    ...services.map(([t, d]) => `- ${t}: ${d}`),
    "",
    "## Institutional engagements",
    ...engagements.map((e) => `- ${e.institution}${e.city ? ` (${e.city})` : ""}: ${e.title}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
