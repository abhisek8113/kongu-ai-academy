import PageHero, { CtaBand } from "@/components/site/PageHero";
import JsonLd, { crumbs } from "@/components/site/JsonLd";
import { team, stats } from "@/lib/company";

export const metadata = { alternates: { canonical: "/team" }, title: "Our Team — Founders & Trainers", description: "Meet Abhisek M (Founder & Lead Trainer, 2000+ students and 200+ corporate employees trained) and Aswini (Co-Founder & Aptitude Trainer) of Kongu A2 Technologies, Coimbatore." };

const SITE = "https://www.kongua2technologies.com";

export default function Team() {
  const people = team.map((m) => ({ "@context": "https://schema.org", "@type": "Person", name: m.name, jobTitle: m.role, description: m.bio, worksFor: { "@type": "Organization", name: "Kongu A2 Technologies", url: SITE }, ...(m.name === "Abhisek M" ? { alumniOf: [{ "@type": "CollegeOrUniversity", name: "PSG College of Arts and Science" }], knowsAbout: ["Data Science", "Machine Learning", "Artificial Intelligence", "Statistics", "Power BI", "Generative AI"], sameAs: ["https://github.com/abhisek8113"] } : {}) }));
  return (
    <>
      <JsonLd data={[crumbs([["Our Team", "/team"]]), ...people]} />
      <PageHero kicker="Our team" title="Practitioners who teach what they build." sub="Kongu A2 Technologies is led by trainers with years of classroom, college and corporate experience in AI, data science and placement training." />
      <section className="border-b border-rule">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          {stats.map(([n, l], i) => <div key={l} className={`py-8 ${i ? "border-l border-rule pl-6" : ""}`}><dt className="font-display text-4xl font-semibold grad-violet">{n}</dt><dd className="mt-1 text-sm text-mute">{l}</dd></div>)}
        </dl>
      </section>
      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          {team.map((m) => (
            <article key={m.name} className="tile reveal">
              <div className="tile-glow bg-[#8B5CF6]" />
              <div className="relative flex items-center gap-5">
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-madder to-[#8B5CF6] font-display text-2xl font-semibold">{m.initials}</div>
                <div><h2 className="text-2xl">{m.name}</h2><p className="text-cyan">{m.role}</p></div>
              </div>
              <p className="relative mt-5 text-mute">{m.bio}</p>
              <ul className="relative mt-5 grid gap-2 text-sm">{m.creds.map((c) => <li key={c} className="flex gap-3"><span className="text-gold">◆</span>{c}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Learn from trainers who have taught thousands." ctas={[["/training", "Explore training"], ["/contact?type=college", "Invite us to your college"]]} />
    </>
  );
}
