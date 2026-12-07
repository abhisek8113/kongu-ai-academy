import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PrintButton from "@/components/PrintButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Certificate", robots: { index: false } };

export default async function CertificatePage({ params }: { params: { id: string } }) {
  const id = decodeURIComponent(params.id).toUpperCase();
  const { data: c } = await createClient().from("certificates").select("*").eq("id", id).maybeSingle();
  if (!c) notFound();
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://www.kongua2technologies.com";
  const verify = `${site}/verify/${c.id}`;
  const date = new Date(c.issued_on || c.created_at || Date.now()).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="py-8 print:p-0">
      <style>{`@page{size:A4 landscape;margin:0} @media print{header,footer,nav{display:none!important} body{background:#fff!important}}`}</style>
      <div className="mb-4 flex justify-center gap-3 print:hidden"><PrintButton label="Download certificate (PDF)" /></div>
      <div className="mx-auto aspect-[297/210] w-full max-w-[1000px] bg-white p-[3%] text-[#0f172a] shadow-2xl print:max-w-none print:shadow-none">
        <div className="relative flex h-full flex-col items-center justify-between border-[6px] border-double border-[#1d4ed8] p-[4%] text-center">
          <div>
            <p className="text-[clamp(14px,2.2vw,22px)] font-bold tracking-[.3em] text-[#1d4ed8]">KONGU A2 TECHNOLOGIES</p>
            <p className="text-[clamp(9px,1vw,12px)] tracking-widest text-[#64748b]">AI · DATA SCIENCE · TRAINING · COIMBATORE</p>
          </div>
          <div>
            <p className="text-[clamp(22px,4vw,44px)] font-semibold" style={{ fontFamily: "Georgia, serif" }}>Certificate of Completion</p>
            <p className="mt-[2%] text-[clamp(11px,1.4vw,16px)] text-[#475569]">This is to certify that</p>
            <p className="mt-[1%] border-b-2 border-[#c9a227] px-8 pb-1 text-[clamp(22px,3.6vw,40px)] font-bold text-[#1d4ed8]" style={{ fontFamily: "Georgia, serif" }}>{c.recipient_name}</p>
            <p className="mt-[2%] text-[clamp(11px,1.4vw,16px)] text-[#475569]">{c.institution ? `of ${c.institution} ` : ""}has successfully completed</p>
            <p className="mt-[1%] text-[clamp(16px,2.4vw,26px)] font-semibold">{c.programme}</p>
          </div>
          <div className="flex w-full items-end justify-between text-left text-[clamp(9px,1.1vw,13px)]">
            <div><p className="font-semibold">{date}</p><p className="text-[#64748b]">Date of issue</p></div>
            <div className="text-center"><p className="font-semibold" style={{ fontFamily: "Georgia, serif" }}>Aswini R · Abhisek M</p><p className="text-[#64748b]">Founder · CEO</p></div>
            <div className="flex items-end gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(verify)}`} alt="Verification QR" className="h-[clamp(48px,8vw,90px)] w-[clamp(48px,8vw,90px)]" />
              <div><p className="font-mono font-semibold">{c.id}</p><p className="text-[#64748b]">Verify: {verify.replace(/^https?:\/\//, "")}</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
