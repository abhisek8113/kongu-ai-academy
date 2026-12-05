import PageHero, { CtaBand } from "@/components/site/PageHero";
import { team } from "@/lib/company";

export const metadata = { alternates: { canonical: "/team" }, title: "Our Team", description: "The people behind Kongu A2 Technologies." };

export default function Team() {
  return (
    <>
      <PageHero kicker="Our team" title="Practitioners who teach what they build." />
      <section className="section">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {team.map((m) => (
            <div key={m.name} className="tile flex gap-6">
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-madder to-[#8B5CF6] font-display text-2xl font-semibold">{m.name.split(" ").map((w) => w[0]).join("")}</div>
              <div><h2 className="text-2xl">{m.name}</h2><p className="text-cyan">{m.role}</p><p className="mt-3 text-sm text-mute">{m.bio}</p></div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Want to train or mentor with us?" ctas={[["/contact?type=partner", "Get in touch"]]} />
    </>
  );
}
