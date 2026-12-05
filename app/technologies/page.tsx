import PageHero, { CtaBand } from "@/components/site/PageHero";
import { TechGrid } from "@/components/site/TechGrid";

export const metadata = { alternates: { canonical: "/technologies" }, title: "Technologies", description: "AI, Machine Learning, Deep Learning, Generative AI, LLMs, Agentic AI, NLP, Computer Vision, Data Science, Cloud, MLOps and Software Engineering at Kongu A2 Technologies." };

export default function Technologies() {
  return (
    <>
      <PageHero kicker="Technology ecosystem" title="Twelve technologies. One connected ecosystem." sub="We teach, research and build across the full AI lifecycle — from data to models to deployed, intelligent products." />
      <section className="section"><div className="wrap"><TechGrid /></div></section>
      <CtaBand title="Want this expertise in your college or team?" ctas={[["/workshops", "Book a workshop"], ["/corporate-training", "Corporate training"]]} />
    </>
  );
}

