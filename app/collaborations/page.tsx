import PageHero, { CtaBand, SectionHead } from "@/components/site/PageHero";
import LeadForm from "@/components/site/LeadForm";
import { engagements } from "@/lib/company";
import { createClient } from "@supabase/supabase-js";

export const revalidate = 300;
export const metadata = { alternates: { canonical: "/collaborations" }, title: "College Collaborations", description: "Workshops and training conducted by Kongu A2 Technologies at Kongunadu Arts and Science College and other institutions. Partner with us for AI workshops and FDPs." };

async function fromDb() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return [];
  try {
    const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const { data } = await sb.from("collaborations").select("*").eq("published", true).order("held_on", { ascending: false, nullsFirst: false });
    return data ?? [];
  } catch { return []; }
}

export default async function Collaborations() {
  const db = await fromDb();
  const featured = engagements[0];
  return (
    <>
      <PageHero kicker="Institutional engagement" title="Training delivered across colleges in Tamil Nadu." sub="We partner with engineering and arts & science colleges for workshops, seminars, faculty development and value-added courses." ctas={[["#collaborate", "Invite us to your college"], ["/workshops", "Workshop formats", "ghost"]]} />
      <section className="section">
        <div className="wrap">
          <div className="glass relative overflow-hidden p-8 sm:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(214,180,106,.22),transparent_55%)]" />
            <div className="relative">
              <p className="kicker text-gold">Featured engagement</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">{featured.institution}</h2>
              <p className="mt-2 text-lg text-cyan">{featured.title}</p>
              <p className="mt-4 max-w-[720px] text-mute">{featured.detail}</p>
              {featured.highlight && <p className="mt-6 inline-flex rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm text-gold">★ {featured.highlight}</p>}
            </div>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {engagements.slice(1).map((e) => <div key={e.institution} className="tile reveal"><h3 className="text-lg">{e.institution}</h3><p className="mt-1 text-sm text-cyan">{e.title}</p><p className="mt-2 text-sm text-mute">{e.detail}</p></div>)}
            {db.map((e: any) => (
              <div key={e.id} className="tile reveal">
                {e.photo_url && <img src={e.photo_url} alt={`${e.title} at ${e.institution}`} loading="lazy" className="-mx-6 -mt-6 mb-5 aspect-video w-[calc(100%+3rem)] max-w-none object-cover" />}
                <h3 className="text-lg">{e.institution}</h3><p className="mt-1 text-sm text-cyan">{e.title}</p>
                {e.held_on && <p className="mt-1 font-mono text-xs text-mute">{new Date(e.held_on).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</p>}
                {e.detail && <p className="mt-2 text-sm text-mute">{e.detail}</p>}
                {e.video_url && <a href={e.video_url} className="mt-3 inline-block text-sm text-cyan" target="_blank" rel="noopener">Watch video →</a>}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="collaborate" className="section scroll-mt-20 border-t border-rule">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHead kicker="Collaborate" title="Let's build the next generation of AI professionals together." sub="Invite us for a workshop, request an FDP or discuss a long-term institutional collaboration." />
          <div className="glass p-6 sm:p-8"><LeadForm kind="college" org="College / university" showKind showParticipants cta="Send collaboration request" /></div>
        </div>
      </section>
      <CtaBand title="Prefer to talk first?" ctas={[["/contact?type=college", "Request a workshop"], ["https://wa.me/919514524599", "WhatsApp us"]]} />
    </>
  );
}
