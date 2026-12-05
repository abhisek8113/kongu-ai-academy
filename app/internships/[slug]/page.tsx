import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import JsonLd, { crumbs, courseLd } from "@/components/site/JsonLd";
import { internships, internshipModes, internshipDurations, FEE_NOTE } from "@/lib/company";

export const generateStaticParams = () => internships.map((i) => ({ slug: i.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) {
  const i = internships.find((x) => x.slug === params.slug);
  return i ? { alternates: { canonical: `/internships/${params.slug}` }, title: i.title, description: `${i.description} Online, offline and hybrid ${i.title.toLowerCase()} in Coimbatore, Tamil Nadu.` } : {};
}

export default function InternshipDetail({ params }: { params: { slug: string } }) {
  const i = internships.find((x) => x.slug === params.slug);
  if (!i) notFound();
  const rows: [string, React.ReactNode][] = [
    ["Domain", i.domain],
    ["Skills required", i.skills.join(", ")],
    ["Tools & technologies", i.tools.join(", ")],
    ["Duration", internshipDurations.join(" · ")],
    ["Mode", internshipModes.join(" · ")],
    ["Eligibility", "UG/PG students of any year, recent graduates and working professionals. Prior skills listed above help but are not mandatory for short-term programmes."],
    ["Application process", "Apply online → application review → short call with a mentor → offer letter → start."],
    ["Internship fee", FEE_NOTE],
    ["Certificate", "Internship completion certificate from Kongu A2 Technologies, verifiable online, issued on completing the project."],
    ["Mentorship", "Guided by our trainers with regular review sessions and project feedback."],
  ];
  return (
    <>
      <JsonLd data={[crumbs([["Internships", "/internships"], [i.title, `/internships/${i.slug}`]]), courseLd(i.title, i.description, `/internships/${i.slug}`)]} />
      <PageHero kicker={`Internship · ${i.domain}`} title={i.title} sub={i.description} ctas={[[`/internships/apply?domain=${i.slug}`, "Apply for this internship"], ["/internships", "All internships", "ghost"]]} />
      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <dl className="tile divide-y divide-rule p-0">
            {rows.map(([k, v]) => <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-[180px_1fr]"><dt className="text-sm text-mute">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="grid content-start gap-5">
            <div className="tile"><p className="kicker">Learning outcomes</p><ul className="mt-4 grid gap-2">{i.outcomes.map((o) => <li key={o} className="flex gap-3"><span className="text-cyan">✓</span>{o}</li>)}</ul></div>
            <div className="tile"><p className="kicker">Project</p><p className="mt-3">{i.project}</p></div>
            <Link href={`/internships/apply?domain=${i.slug}`} className="btn-red">Apply now</Link>
          </div>
        </div>
      </section>
    </>
  );
}
