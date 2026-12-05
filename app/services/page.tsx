import PageHero, { SectionHead } from "@/components/site/PageHero";
import LeadForm from "@/components/site/LeadForm";
import { services } from "@/lib/company";

export const metadata = { alternates: { canonical: "/services" }, title: "Technology Services", description: "AI application development, ML models, RAG chatbots, custom LLM solutions, dashboards, AI automation and cloud deployment by Kongu A2 Technologies." };

export default function Services() {
  return (
    <>
      <PageHero kicker="Technology services" title="Intelligent solutions, built and deployed." sub="We design and build AI applications, data products and automation for startups, institutions and businesses." ctas={[["#enquire", "Start a project"], ["/projects", "See our work", "ghost"]]} />
      <section className="section">
        <div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([t, d], i) => <div key={t} className="tile reveal"><span className="font-mono text-sm text-cyan">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-3 text-lg">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div>)}
        </div>
      </section>
      <section id="enquire" className="section scroll-mt-20 border-t border-rule">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHead kicker="Service enquiry" title="Tell us what you want to build" sub="Share the problem, data and timeline. We'll come back with an approach and estimate." />
          <div className="glass p-6 sm:p-8"><LeadForm kind="service" org="Company / organisation" interests={services.map((s) => s[0])} cta="Send project enquiry" /></div>
        </div>
      </section>
    </>
  );
}
