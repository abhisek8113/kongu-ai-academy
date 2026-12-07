import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Certificate verification" };
export const dynamic = "force-dynamic";

export default async function VerifyId({ params }: { params: { id: string } }) {
  const id = decodeURIComponent(params.id).toUpperCase();
  let cert: any = null;
  try {
    const { data } = await createClient().from("certificates").select("*").eq("id", id).maybeSingle();
    cert = data;
  } catch {}
  return (
    <div className="wrap max-w-xl py-14">
      {cert ? (
        <div className="card border-2 border-green-700">
          <div className="pill bg-green-700 text-white">Verified</div>
          <h1 className="mt-3 text-3xl font-semibold">{cert.recipient_name}</h1>
          <p className="mt-2 text-lg">completed <b>{cert.programme}</b></p>
          <p className="mt-1 text-mute">{cert.institution ? `${cert.institution} · ` : ""}Issued {cert.issued_on} by Kongu A2 Technologies</p>
          <p className="mt-4 text-sm text-mute">Certificate ID {cert.id}</p>
          <Link href={`/certificate/${cert.id}`} className="btn-red mt-4 inline-flex">View / download certificate</Link>
        </div>
      ) : (
        <div className="card border-2 border-red-700">
          <div className="pill bg-red-700 text-white">Not found</div>
          <h1 className="mt-3 text-2xl font-semibold">No certificate with ID {id}</h1>
          <p className="mt-2 text-mute">Check the ID and try again, or contact us on +91 95145 24599.</p>
        </div>
      )}
      <Link href="/verify" className="mt-6 inline-block font-semibold text-madder underline">Verify another</Link>
    </div>
  );
}
