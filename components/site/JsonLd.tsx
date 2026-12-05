const SITE = "https://www.kongua2technologies.com";

export default function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export const crumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })),
});

export const faqLd = (qa: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const provider = { "@type": "Organization", name: "Kongu A2 Technologies", sameAs: SITE };

export const courseLd = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org", "@type": "Course", name, description, url: `${SITE}${path}`, provider,
  hasCourseInstance: [{ "@type": "CourseInstance", courseMode: ["Online", "Onsite"], location: "Coimbatore, Tamil Nadu, India" }],
});
