import Link from "next/link";
import PageHero, { CtaBand, SectionHead } from "@/components/site/PageHero";
import { StatusCheck } from "@/components/site/InternshipForm";
import { internships, internshipTypes, FEE_NOTE } from "@/lib/company";

export const metadata = { alternates: { canonical: "/internships" }, title: "Internships", description: "AI, Machine Learning, Data Science, Generative AI, LLM, NLP, Computer Vision, Cloud, Full Stack and MLOps internships — online, offline and hybrid — from Kongu A2 Technologies, Coimbatore." };

export default function Internships() {
  return (
    <>
      <PageHero kicker="Internship portal" title="Industry-oriented internships in AI and emerging technology."
        sub="Fifteen domains. Online, offline and hybrid. Every intern builds a real project with mentor guidance and receives a certificate on completion."
        ctas={[["/internships/apply", "Apply for internship"], ["#domains", "Browse domains", "ghost"]]} />
      <section className="section">
        <div className="wrap">
          <SectionHead kicker="Internship types" title="Choose how you want to learn" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{internshipTypes.map(([t, d]) => <div key={t} className="tile reveal"><h3>{t}</h3><p className="mt-1 text-sm text-mute">{d}</p></div>)}</div>
        </div>
      </section>
      <section id="domains" className="section border-t border-rule">
        <div className="wrap">
          <SectionHead kicker="Domains" title="15 internship domains" sub={`Fees: ${FEE_NOTE.toLowerCase()} — they depend on mode and duration.`} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {internships.map((i) => (
              <Link key={i.slug} href={`/internships/${i.slug}`} className="tile reveal group block">
                <span className="pill text-cyan">{i.domain}</span>
                <h3 className="mt-4 text-lg">{i.title}</h3>
                <p className="mt-2 text-sm text-mute">{i.description}</p>
                <p className="mt-4 text-xs text-mute">Project: <span className="text-ink">{i.project}</span></p>
                <span className="mt-4 inline-block text-sm text-cyan transition group-hover:translate-x-1">View details →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead kicker="Already applied?" title="Track your application" sub="Enter the application ID you received and the email you applied with." />
          <div className="tile"><StatusCheck /></div>
        </div>
      </section>
      <CtaBand title="Ready to build something real?" ctas={[["/internships/apply", "Apply now"], ["/contact?type=internship", "Ask a question"]]} />
    </>
  );
}
