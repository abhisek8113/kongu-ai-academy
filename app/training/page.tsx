import Link from "next/link";
import PageHero, { CtaBand, SectionHead } from "@/components/site/PageHero";
import { programTracks } from "@/lib/company";

export const metadata = { alternates: { canonical: "/training" }, title: "Courses & Training", description: "AI, Data Science, Generative AI, LLM, RAG, AI Agents, AWS, Azure, Google Cloud, Docker, Kubernetes and MLOps training in Coimbatore and online." };

const levelColor = { Beginner: "#2DD4BF", Intermediate: "#386BFF", Advanced: "#C084FC" } as const;

export default function Training() {
  return (
    <>
      <PageHero kicker="Courses & training" title="Structured pathways from beginner to advanced." sub="Instructor-led programmes with hands-on Colab labs, real datasets and a project at the end of every module." ctas={[["/contact?type=general", "Enquire about a course"], ["/courses", "Open learning labs", "ghost"]]} />
      {programTracks.map((tr) => (
        <section key={tr.track} className="section border-b border-rule">
          <div className="wrap">
            <SectionHead kicker="Track" title={tr.track} sub={tr.blurb} />
            {(["Beginner", "Intermediate", "Advanced"] as const).map((lv) => {
              const ps = tr.programs.filter((p) => p.level === lv);
              if (!ps.length) return null;
              return (
                <div key={lv} className="mt-10">
                  <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em]" style={{ color: levelColor[lv] }}><span className="h-2 w-2 rounded-full" style={{ background: levelColor[lv] }} />{lv}</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {ps.map((p) => (
                      <div key={p.name} className="tile reveal">
                        <h3 className="text-lg">{p.name}</h3>
                        <ul className="mt-3 flex flex-wrap gap-1.5">{p.topics.map((t) => <li key={t} className="pill">{t}</li>)}</ul>
                        <Link href={`/contact?type=general`} className="mt-4 inline-block text-sm text-cyan">Enquire →</Link>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
      <CtaBand title="Training for a whole batch or department?" sub="We run these programmes as college workshops, value-added courses and FDPs." ctas={[["/workshops", "Book a workshop"], ["/corporate-training", "Corporate training"]]} />
    </>
  );
}
