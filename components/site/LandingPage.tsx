import Link from "next/link";
import PageHero, { CtaBand, SectionHead } from "@/components/site/PageHero";
import JsonLd, { crumbs, faqLd, courseLd } from "@/components/site/JsonLd";
import { landingBySlug, landings } from "@/lib/landing";

export function landingMeta(slug: string) {
  const l = landingBySlug(slug);
  return { title: { absolute: `${l.title} | Kongu A2 Technologies` }, description: l.description, keywords: [l.keyword, ...l.topics], alternates: { canonical: `/${l.slug}` }, openGraph: { title: l.title, description: l.description, url: `/${l.slug}` } };
}

export default function LandingPage({ slug }: { slug: string }) {
  const l = landingBySlug(slug);
  const ld: object[] = [crumbs([[l.h1, `/${l.slug}`]]), faqLd(l.faq)];
  if (l.kind === "course") ld.push(courseLd(l.h1, l.description, `/${l.slug}`));
  return (
    <>
      <JsonLd data={ld} />
      <PageHero kicker={l.keyword} title={l.h1} sub={l.intro} ctas={[[l.cta[0], l.cta[1]], ["/contact", "Talk to us", "ghost"]]} />
      <section className="section">
        <div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {l.points.map(([t, d]) => <div key={t} className="tile reveal"><h2 className="text-lg">{t}</h2><p className="mt-2 text-sm text-mute">{d}</p></div>)}
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap">
          <SectionHead kicker="What you'll learn" title={`${l.keyword}: topics covered`} />
          <ul className="mt-8 flex flex-wrap gap-2">{l.topics.map((t) => <li key={t} className="pill text-[13px] text-ink">{t}</li>)}</ul>
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap max-w-[860px]">
          <SectionHead kicker="FAQ" title="Frequently asked questions" />
          <div className="mt-8 divide-y divide-rule border-y border-rule">
            {l.faq.map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer text-lg font-medium">{q}</summary><p className="mt-3 text-mute">{a}</p></details>)}
          </div>
        </div>
      </section>
      <section className="section border-t border-rule">
        <div className="wrap">
          <p className="kicker">Related</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {landings.filter((x) => x.slug !== l.slug).map((x) => <li key={x.slug}><Link href={`/${x.slug}`} className="text-mute hover:text-cyan">{x.keyword}</Link></li>)}
          </ul>
        </div>
      </section>
      <CtaBand title={`Start with ${l.keyword.toLowerCase()} at Kongu A2 Technologies.`} ctas={[l.cta, ["https://wa.me/919514524599", "WhatsApp us"]]} />
    </>
  );
}
