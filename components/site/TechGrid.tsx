import Link from "next/link";
import { technologies } from "@/lib/company";

export function TechGrid({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {technologies.slice(0, limit).map((t, i) => (
        <Link key={t.slug} href={`/technologies/${t.slug}`} className="tile reveal group block">
          <div className="tile-glow" style={{ background: t.hue }} />
          <TechGlyph hue={t.hue} seed={i} />
          <h3 className="mt-5 text-xl">{t.name}</h3>
          <p className="mt-2 text-sm text-mute">{t.intro}</p>
          <p className="mt-4 flex flex-wrap gap-1.5">{t.tools.slice(0, 3).map((x) => <span key={x} className="pill">{x}</span>)}</p>
          <span className="mt-5 inline-block text-sm text-cyan transition group-hover:translate-x-1">Explore more →</span>
        </Link>
      ))}
    </div>
  );
}

/** Small animated 3D-style network glyph (pure SVG, no WebGL cost). */
export function TechGlyph({ hue, seed = 0 }: { hue: string; seed?: number }) {
  const pts = Array.from({ length: 7 }, (_, k) => {
    const a = (k / 7) * Math.PI * 2 + seed;
    return [32 + Math.cos(a) * (18 + ((k * 7 + seed) % 5) * 2), 32 + Math.sin(a) * 18 * 0.7];
  });
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true" className="relative">
      <g style={{ transformOrigin: "32px 32px", animation: `spin ${18 + seed}s linear infinite` }}>
        {pts.map(([x, y], k) => <line key={k} x1="32" y1="32" x2={x} y2={y} stroke={hue} strokeOpacity=".5" />)}
        {pts.map(([x, y], k) => <line key={"r" + k} x1={x} y1={y} x2={pts[(k + 2) % 7][0]} y2={pts[(k + 2) % 7][1]} stroke={hue} strokeOpacity=".2" />)}
        {pts.map(([x, y], k) => <circle key={"c" + k} cx={x} cy={y} r="2.2" fill={hue} />)}
      </g>
      <circle cx="32" cy="32" r="6" fill={hue} opacity=".9" /><circle cx="32" cy="32" r="11" fill={hue} opacity=".15" />
    </svg>
  );
}
