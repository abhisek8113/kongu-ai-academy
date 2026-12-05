import PageHero, { CtaBand, SectionHead } from "@/components/site/PageHero";
import { BRAND, stats } from "@/lib/company";

export const metadata = { alternates: { canonical: "/about" }, title: "About Us", description: `${BRAND.name} is a Coimbatore-based AI, technology, education and research company bridging academic learning and real-world technology.` };

const values = [
  ["Practical first", "Every concept is learned by building it — notebooks, apps and deployed projects."],
  ["Honest outcomes", "We publish what we have actually done. No inflated numbers, no fake guarantees."],
  ["Industry relevance", "Curriculum tracks the tools and problems companies are working on now."],
  ["Research mindset", "We test, measure and explain — in teaching and in the solutions we build."],
  ["Access for all", "Browser-based labs mean any student with a laptop can learn advanced AI."],
  ["Long-term partnership", "We work with colleges and teams over semesters, not one-off events."],
];
const expertise = ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Generative AI & LLMs", "Agentic AI", "NLP", "Computer Vision", "Data Science & Statistics", "Power BI & Business Intelligence", "Cloud Computing", "MLOps", "Full-stack Development"];
const method = [
  ["01", "Concept", "Short, visual explanation of the idea and why it matters."],
  ["02", "Build", "Hands-on lab in Google Colab with a real dataset."],
  ["03", "Apply", "A guided project that mirrors an industry problem."],
  ["04", "Ship", "Deploy, document and present the work for a portfolio."],
];

export default function About() {
  return (
    <>
      <PageHero kicker="About Kongu A2 Technologies" title="A bridge between academic learning and real-world technology."
        sub="We are an integrated AI, technology, education and research company based in Coimbatore. We train students, colleges and companies — and we build intelligent solutions with the same tools we teach."
        ctas={[["/contact", "Talk to us"], ["/technologies", "Our technologies", "ghost"]]} />
      <section className="border-b border-rule">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">{stats.map(([n, l], i) => <div key={l} className={`py-8 ${i ? "border-l border-rule pl-6" : ""}`}><dt className="font-display text-4xl font-semibold grad-violet">{n}</dt><dd className="mt-1 text-sm text-mute">{l}</dd></div>)}</dl>
      </section>
      <section className="section">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <div className="tile reveal"><div className="tile-glow bg-madder" /><p className="kicker">Vision</p><p className="mt-4 font-display text-2xl leading-snug">To empower individuals, institutions and organizations through accessible, practical and innovative technology education and intelligent digital solutions.</p></div>
          <div className="tile reveal"><div className="tile-glow bg-[#8B5CF6]" /><p className="kicker">Mission</p><p className="mt-4 font-display text-2xl leading-snug">To bridge the gap between academic knowledge and industrial applications through high-quality technical training, hands-on internships, research opportunities and AI-driven solutions.</p></div>
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap">
          <SectionHead kicker="Core values" title="What we stand for" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{values.map(([t, d]) => <div key={t} className="tile reveal"><h3 className="text-lg">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div>)}</div>
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div><SectionHead kicker="Technical expertise" title="Depth across the modern AI stack" sub="From statistics and classical machine learning to LLM agents and cloud deployment." />
            <ul className="mt-8 flex flex-wrap gap-2">{expertise.map((e) => <li key={e} className="pill text-[12.5px] text-ink">{e}</li>)}</ul></div>
          <div><SectionHead kicker="Learning methodology" title="Concept → Build → Apply → Ship" />
            <ol className="mt-8 grid gap-4">{method.map(([n, t, d]) => <li key={n} className="tile reveal flex gap-5"><span className="font-mono text-cyan">{n}</span><div><h3 className="text-lg">{t}</h3><p className="text-sm text-mute">{d}</p></div></li>)}</ol></div>
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap"><SectionHead kicker="Industry relevance" title="Trained on the problems companies pay to solve" sub="Churn prediction, credit risk, segmentation, document assistants, executive dashboards — our labs and internships use the same kinds of data and tools found in industry teams." /></div>
      </section>
      <CtaBand title="Let's build the next generation of AI professionals together." ctas={[["/collaborations", "Partner with us"], ["/internships", "Explore internships"]]} />
    </>
  );
}
