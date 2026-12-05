import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function PageHero({ kicker, title, sub, ctas = [] }: { kicker: string; title: string; sub?: string; ctas?: [string, string, ("red" | "ghost")?][] }) {
  return (
    <section className="relative -mt-[68px] overflow-hidden border-b border-rule pb-16 pt-36 sm:pb-24 sm:pt-44">
      <Reveal />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(139,92,246,.22),transparent_50%),radial-gradient(ellipse_at_10%_90%,rgba(0,212,255,.12),transparent_50%)]" />
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]" />
      <div className="orb left-[70%] top-[18%] h-64 w-64" aria-hidden="true" />
      <div className="wrap relative">
        <p className="kicker">{kicker}</p>
        <h1 className="mt-4 max-w-[880px] text-[38px] leading-[1.05] sm:text-[60px]"><span className="grad-text">{title}</span></h1>
        {sub && <p className="mt-6 max-w-[680px] text-lg text-mute">{sub}</p>}
        {ctas.length > 0 && (
          <div className="mt-9 flex flex-wrap gap-3">
            {ctas.map(([href, label, v]) => <Link key={href + label} href={href} className={v === "ghost" ? "btn-ghost" : "btn-red"}>{label}</Link>)}
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaBand({ title, sub, ctas }: { title: string; sub?: string; ctas: [string, string][] }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="glass relative overflow-hidden p-8 sm:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgba(56,107,255,.35),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(139,92,246,.25),transparent_55%)]" />
          <div className="relative">
            <h2 className="h-section max-w-[760px]">{title}</h2>
            {sub && <p className="mt-4 max-w-[620px] text-mute">{sub}</p>}
            <div className="mt-8 flex flex-wrap gap-3">{ctas.map(([h, l], i) => <Link key={h + l} href={h} className={i ? "btn-ghost" : "btn-red"}>{l}</Link>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="reveal max-w-[760px]">
      <p className="kicker">{kicker}</p>
      <h2 className="h-section mt-3">{title}</h2>
      {sub && <p className="mt-4 text-mute">{sub}</p>}
    </div>
  );
}
