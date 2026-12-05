import Link from "next/link";
import { Logo } from "@/components/SiteNav";
import { BRAND } from "@/lib/company";
import { landings } from "@/lib/landing";

const cols: [string, [string, string][]][] = [
  ["Company", [["/about", "About Us"], ["/team", "Our Team"], ["/services", "Services"], ["/projects", "Projects & Research"], ["/contact", "Contact Us"]]],
  ["Learn", [["/technologies", "Technologies"], ["/training", "Courses & Training"], ["/courses", "Learning Labs"], ["/resources", "Free resources"], ["/verify", "Verify a certificate"]]],
  ["Partner", [["/workshops", "College Workshops"], ["/collaborations", "College Collaborations"], ["/corporate-training", "Corporate Training"], ["/internships", "Internships"], ["/internships/apply", "Apply for Internship"]]],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-rule bg-[linear-gradient(180deg,#070B18,#0A0F24)]">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-3xl" />
      <div className="wrap relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-3"><Logo size={38} /><span className="font-display text-[15px] font-semibold leading-none tracking-[0.1em]">KONGU <span className="text-cyan">A2</span><span className="block pt-1 text-[10px] tracking-[0.32em] text-mute">TECHNOLOGIES</span></span></div>
          <p className="mt-5 max-w-xs text-sm text-mute">An AI, technology, education and research company building practical skills and intelligent solutions from Coimbatore.</p>
          <p className="mt-4 font-display text-sm text-gold">{BRAND.tagline}</p>
        </div>
        {cols.map(([h, ls]) => (
          <div key={h}><p className="kicker">{h}</p><ul className="mt-4 space-y-2 text-sm">{ls.map(([href, l]) => <li key={href}><Link className="text-mute hover:text-ink" href={href}>{l}</Link></li>)}</ul></div>
        ))}
        <div className="text-sm">
          <p className="kicker">Contact</p>
          <ul className="mt-4 space-y-2">
            <li><a className="text-mute hover:text-ink" href={`https://wa.me/${BRAND.phoneRaw}`}>WhatsApp · {BRAND.phone}</a></li>
            <li><a className="text-mute hover:text-ink" href={`tel:+${BRAND.phoneRaw}`}>Call · {BRAND.phone}</a></li>
            <li><a className="break-all text-mute hover:text-ink" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
            <li className="text-mute">{BRAND.city}</li>
          </ul>
          <Link href="/internships/apply" className="btn-red mt-5 min-h-[40px] px-4 text-sm">Apply for Internship</Link>
        </div>
      </div>
      <div className="wrap relative border-t border-rule py-5">
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-mute">{landings.map((l) => <Link key={l.slug} href={`/${l.slug}`} className="hover:text-ink">{l.keyword}</Link>)}</p>
      </div>
      <div className="wrap relative flex flex-wrap justify-between gap-3 border-t border-rule py-6 text-xs text-mute">
        <span>© {new Date().getFullYear()} Kongu A2 Technologies. All rights reserved.</span>
        <span className="flex gap-5"><Link href="/privacy" className="hover:text-ink">Privacy policy</Link><Link href="/terms" className="hover:text-ink">Terms & conditions</Link><Link href="/admin-login" className="hover:text-ink">Admin</Link></span>
      </div>
    </footer>
  );
}
