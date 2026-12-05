import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero, { CtaBand } from "@/components/site/PageHero";
import JsonLd, { crumbs } from "@/components/site/JsonLd";
import { technologies, internships } from "@/lib/company";

export const generateStaticParams = () => technologies.map((t) => ({ slug: t.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) {
  const t = technologies.find((x) => x.slug === params.slug);
  return t ? { alternates: { canonical: `/technologies/${params.slug}` }, title: `${t.name} Training & Solutions`, description: t.intro } : {};
}

export default function Tech({ params }: { params: { slug: string } }) {
  const t = technologies.find((x) => x.slug === params.slug);
  if (!t) notFound();
  const related = internships.filter((i) => t.name.toLowerCase().includes(i.domain.toLowerCase()) || i.title.toLowerCase().includes(t.name.split(" ")[0].toLowerCase())).slice(0, 3);
  return (
    <>
      <JsonLd data={crumbs([["Technologies", "/technologies"], [t.name, `/technologies/${t.slug}`]])} />
      <PageHero kicker={`Technology · ${t.short}`} title={t.name} sub={t.intro} ctas={[["/training", "View training"], ["/internships", "Internships", "ghost"]]} />
      <section className="section">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <div className="tile"><p className="kicker">Real-world applications</p><ul className="mt-5 grid gap-3">{t.applications.map((a) => <li key={a} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full" style={{ background: t.hue }} />{a}</li>)}</ul></div>
          <div className="tile"><p className="kicker">Tools & frameworks</p><ul className="mt-5 flex flex-wrap gap-2">{t.tools.map((a) => <li key={a} className="pill text-[13px] text-ink">{a}</li>)}</ul></div>
        </div>
        {related.length > 0 && (
          <div className="wrap mt-12"><p className="kicker">Related internships</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">{related.map((i) => <Link key={i.slug} href={`/internships/${i.slug}`} className="tile block"><h3>{i.title}</h3><p className="mt-2 text-sm text-mute">{i.description}</p></Link>)}</div></div>
        )}
      </section>
      <CtaBand title={`Bring ${t.name} to your institution or team.`} ctas={[["/contact?type=workshop", "Request a workshop"], ["/services", "Build a solution"]]} />
    </>
  );
}
