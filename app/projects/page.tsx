import Link from "next/link";
import PageHero, { CtaBand, SectionHead } from "@/components/site/PageHero";
import { projects, projectCategories } from "@/lib/company";

export const metadata = { alternates: { canonical: "/projects" }, title: "Projects & Research", description: "AI, machine learning, NLP, RAG and analytics projects built and demonstrated by Kongu A2 Technologies, plus student internship projects." };

export default function Projects() {
  return (
    <>
      <PageHero kicker="Projects & research" title="Real problems. Working solutions." sub="Projects we have built and demonstrated in our labs — each one opens as a runnable lab." />
      <section className="section">
        <div className="wrap">
          <ul className="flex flex-wrap gap-2">{projectCategories.map((c) => <li key={c} className="pill">{c}</li>)}</ul>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="tile reveal">
                <span className="pill text-cyan">{p.category}</span>
                <h3 className="mt-4 text-xl">{p.title}</h3>
                <dl className="mt-4 grid gap-2 text-sm">
                  <div><dt className="inline text-mute">Problem: </dt><dd className="inline">{p.problem}</dd></div>
                  <div><dt className="inline text-mute">Implementation: </dt><dd className="inline">{p.overview}</dd></div>
                  <div><dt className="inline text-mute">Application: </dt><dd className="inline">{p.application}</dd></div>
                </dl>
                <p className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="pill">{s}</span>)}</p>
                <Link href={p.href} className="mt-5 inline-block text-sm text-cyan">Open the lab →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap"><SectionHead kicker="Student internship projects" title="Built by our interns" sub="Intern projects are published here once they are reviewed and the student agrees to share them." /></div>
      </section>
      <CtaBand title="Build your own project with a mentor." ctas={[["/internships/apply", "Apply for internship"], ["/services#enquire", "Commission a project"]]} />
    </>
  );
}
