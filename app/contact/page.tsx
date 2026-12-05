import PageHero from "@/components/site/PageHero";
import LeadForm from "@/components/site/LeadForm";
import { BRAND } from "@/lib/company";

export const metadata = { alternates: { canonical: "/contact" }, title: "Contact Us", description: "Contact Kongu A2 Technologies, Coimbatore — internships, college workshops, corporate training and technology services." };

export default function Contact() {
  const items = [
    ["Phone", BRAND.phone, `tel:+${BRAND.phoneRaw}`],
    ["WhatsApp", BRAND.phone, `https://wa.me/${BRAND.phoneRaw}`],
    ["Email", BRAND.email, `mailto:${BRAND.email}`],
    ["Location", BRAND.city, `https://maps.google.com/?q=${encodeURIComponent(BRAND.mapQuery)}`],
  ];
  return (
    <>
      <PageHero kicker="Contact us" title="Let's talk about what you want to build." sub="College collaborations, internships, corporate training or a technology project — we reply within 48 hours." />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="grid content-start gap-4">
            {items.map(([k, v, h]) => <a key={k} href={h} className="tile block"><p className="kicker">{k}</p><p className="mt-2 break-all text-lg">{v}</p></a>)}
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe title="Map of Coimbatore" src={`https://maps.google.com/maps?q=${encodeURIComponent(BRAND.mapQuery)}&z=11&output=embed`} className="h-64 w-full grayscale invert-[.9]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
          <div className="glass p-6 sm:p-8"><LeadForm showKind cta="Send message" /></div>
        </div>
      </section>
    </>
  );
}
