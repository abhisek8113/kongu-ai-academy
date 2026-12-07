"use client";
export default function PrintButton({ label = "Download PDF" }: { label?: string }) {
  return <button onClick={() => window.print()} className="btn-red print:hidden">{label}</button>;
}
