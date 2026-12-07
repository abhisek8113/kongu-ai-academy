import OtpForm from "@/components/OtpForm";

export const metadata = { title: "Verify sign-in", robots: { index: false, follow: false } };

export default function VerifyLogin({ searchParams }: { searchParams: { next?: string } }) {
  return (
    <div className="wrap max-w-md py-14">
      <div className="card"><OtpForm next={searchParams.next ?? ""} /></div>
    </div>
  );
}
