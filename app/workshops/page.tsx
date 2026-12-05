import PageHero, { CtaBand, SectionHead } from "@/components/site/PageHero";
import LeadForm from "@/components/site/LeadForm";
import { workshopDomains } from "@/lib/company";

export const metadata = { alternates: { canonical: "/workshops" }, title: "College AI Workshops", description: "Hands-on AI, Python, Machine Learning, Generative AI, LLM, RAG, Cloud and Power BI workshops, seminars and FDPs for colleges in Coimbatore and Tamil Nadu." };

const formats = [
  ["Seminar", "90 minutes to half a day — inspiring overview with live demos."],
  ["Hands-on workshop", "1–3 days — every participant finishes working notebooks."],
  ["Faculty Development Programme", "5 days — faculty receive a complete lab kit to teach from."],
  ["Value-added course", "30–45 hours across a semester, mapped to your syllabus."],
];

export default function Workshops() {
  return (
    <>
      <PageHero kicker="Workshops & seminars" title="Hands-on AI workshops your students will remember." sub="Technical workshops, seminars, FDPs and hands-on training delivered on campus or online." ctas={[["#book", "Book a workshop"], ["/collaborations", "Past engagements", "ghost"]]} />
      <section className="section">
        <div className="wrap">
          <SectionHead kicker="Formats" title="Pick the format that fits your calendar" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{formats.map(([t, d]) => <div key={t} className="tile reveal"><h3>{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div>)}</div>
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap">
          <SectionHead kicker="Workshop domains" title="What we can run at your college" />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{workshopDomains.map((d, i) => <li key={d} className="tile reveal flex items-center gap-4 py-4"><span className="font-mono text-sm text-cyan">{String(i + 1).padStart(2, "0")}</span>{d}</li>)}</ul>
        </div>
      </section>
      <section id="book" className="section scroll-mt-20 border-t border-rule">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHead kicker="Book a workshop" title="Request a workshop" sub="Tell us your department, batch size and preferred dates. We'll reply with a plan and syllabus within 48 hours." />
          <div className="glass p-6 sm:p-8"><LeadForm kind="workshop" org="College / department" interests={workshopDomains} showParticipants cta="Request workshop" /></div>
        </div>
      </section>
      <CtaBand title="Let's build the next generation of AI professionals together." ctas={[["/contact?type=college", "Invite us to your college"], ["/collaborations#collaborate", "Discuss collaboration"]]} />
    </>
  );
}
