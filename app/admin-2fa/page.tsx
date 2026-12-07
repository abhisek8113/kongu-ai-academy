import TwoFactor from "@/components/TwoFactor";

export const metadata = { title: "Admin verification", robots: { index: false, follow: false } };

export default function AdminTwoFactor() {
  return (
    <div className="wrap max-w-md py-14">
      <div className="rounded-2xl border border-gold/40 p-6"><TwoFactor /></div>
    </div>
  );
}
