import PageHero, { SectionHead } from "@/components/site/PageHero";
import LeadForm from "@/components/site/LeadForm";
import { corporateTopics } from "@/lib/company";

export const metadata = { alternates: { canonical: "/corporate-training" }, title: "Corporate AI Training", description: "Customised corporate training in Generative AI, AI automation, LLM integration, data analytics, machine learning, cloud and Power BI for teams in Coimbatore and across India." };

const how = [["Discover", "We map your team's roles, tools and goals."], ["Design", "A custom syllabus using your kind of data and use cases."], ["Deliver", "Instructor-led, hands-on sessions — on-site or online."], ["Deploy", "Teams leave with working prototypes and playbooks."]];

export default function Corporate() {
  return (
    <>
      <PageHero kicker="Corporate training" title="Make your team AI-ready." sub="Customised, hands-on programmes that turn AI from a buzzword into everyday productivity for your organisation." ctas={[["#enquire", "Request a proposal"], ["/services", "Technology services", "ghost"]]} />
      <section className="section">
        <div className="wrap">
          <SectionHead kicker="Programmes" title="Customised training in" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{corporateTopics.map((t) => <div key={t} className="tile reveal flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-cyan" />{t}</div>)}</div>
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap">
          <SectionHead kicker="How it works" title="From discovery to deployment" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{how.map(([t, d], i) => <li key={t} className="tile reveal"><span className="font-mono text-sm text-cyan">0{i + 1}</span><h3 className="mt-2 text-lg">{t}</h3><p className="mt-1 text-sm text-mute">{d}</p></li>)}</ol>
        </div>
      </section>
      <section id="enquire" className="section scroll-mt-20 border-t border-rule">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHead kicker="Corporate enquiry" title="Tell us about your team" sub="We'll respond with a tailored proposal within 48 hours." />
          <div className="glass p-6 sm:p-8"><LeadForm kind="corporate" org="Company" interests={corporateTopics} showParticipants cta="Request proposal" /></div>
        </div>
      </section>
    </>
  );
}
