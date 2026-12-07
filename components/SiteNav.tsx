"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import LogoutButton from "@/components/LogoutButton";

import { nav } from "@/lib/company";
const links: [string, string][] = [
  ["/", "Home"], ["/about", "About Us"], ["/technologies", "Technologies"], ["/training", "Courses & Training"],
  ["/internships", "Internships"], ["/workshops", "Workshops"], ["/collaborations", "College Collaborations"],
  ["/corporate-training", "Corporate Training"], ["/projects", "Projects & Research"], ["/services", "Services"],
  ["/team", "Our Team"], ["/contact", "Contact Us"], ["/courses", "Learning Labs"],
];

export default function SiteNav({ user, isAdmin, unread = 0 }: { user: boolean; isAdmin: boolean; unread?: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const Bell = () => (
    <Link href="/notifications" aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`} className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-mute hover:bg-white/5 hover:text-ink">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2zM10 20a2 2 0 0 0 4 0" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      {unread > 0 && <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-madder px-1 text-[10px] font-semibold text-white">{unread > 9 ? "9+" : unread}</span>}
    </Link>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? "border-b border-white/10 bg-night/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}>
      <div className="wrap flex h-[68px] items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo />
          <span className="font-display text-[14px] font-semibold leading-none tracking-[0.1em]">KONGU <span className="text-cyan">A2</span><span className="block pt-1 text-[9.5px] font-medium tracking-[0.32em] text-mute">TECHNOLOGIES</span></span>
        </Link>
        <nav className="ml-auto hidden items-center gap-5 text-[14px] text-mute xl:flex" aria-label="Main">
          {nav.map((n) => n.children ? (
            <div key={n.label} className="group relative">
              <Link href={n.href} className="inline-flex items-center gap-1 py-6 transition hover:text-ink">{n.label}<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 4l3 3 3-3" stroke="currentColor" fill="none" strokeWidth="1.4" /></svg></Link>
              <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-1 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="glass min-w-[220px] bg-night/95 p-2">{n.children.map(([h, l]) => <Link key={h} href={h} className="block rounded-lg px-3 py-2 text-ink/90 hover:bg-white/5">{l}</Link>)}</div>
              </div>
            </div>
          ) : <Link key={n.href} href={n.href} className="transition hover:text-ink">{n.label}</Link>)}
        </nav>
        <div className="ml-auto hidden items-center gap-2 xl:ml-2 xl:flex">
          {user ? (
            <>
              <Bell />
              <Link href="/dashboard" className="px-2 text-[14px] text-mute hover:text-ink">Dashboard</Link>
              {isAdmin && <Link href="/admin" className="px-2 text-[14px] text-gold hover:brightness-110">Admin console</Link>}
              <LogoutButton className="px-2 text-[14px] text-mute hover:text-ink" />
            </>
          ) : (
            <>
              <Link href="/login" className="px-2 text-[14px] text-mute hover:text-ink">Login</Link>
              <Link href="/admin-login" className="px-2 text-[14px] text-gold hover:text-ink">Admin</Link>
            </>
          )}
          <Link href="/workshops#book" className="btn-ghost ml-1 min-h-[40px] px-3 text-[13.5px]">Book a Workshop</Link>
          <Link href="/internships/apply" className="btn-red min-h-[40px] px-3 text-[13.5px]">Apply for Internship</Link>
        </div>
        <div className="ml-auto flex items-center gap-1 xl:hidden">
          {user && <Bell />}
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              {open ? <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.6" /> : <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap h-[calc(100dvh-68px)] overflow-y-auto pb-10 pt-4 xl:hidden" aria-label="Mobile">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-rule py-4 text-lg">{label}</Link>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/internships/apply" onClick={() => setOpen(false)} className="btn-red">Apply for Internship</Link>
            <Link href="/workshops#book" onClick={() => setOpen(false)} className="btn-ghost">Book a Workshop</Link>
            {user ? <Link href="/dashboard" onClick={() => setOpen(false)} className="btn-ghost">Dashboard</Link> : <><Link href="/login" onClick={() => setOpen(false)} className="btn-ghost">Student Login</Link><Link href="/admin-login" onClick={() => setOpen(false)} className="btn-ghost text-gold">Admin Login</Link></>}
            {isAdmin && <Link href="/admin" onClick={() => setOpen(false)} className="btn-ghost text-gold">Admin</Link>}
            {user && <LogoutButton className="btn-ghost" />}
          </div>
        </nav>
      )}
    </header>
  );
}

export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="ka2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#386BFF" /><stop offset=".55" stopColor="#8B5CF6" /><stop offset="1" stopColor="#00D4FF" /></linearGradient>
      </defs>
      <path d="M20 2l15.6 9v18L20 38 4.4 29V11z" fill="#0C1328" stroke="url(#ka2)" strokeWidth="1.6" />
      <path d="M13 12v16M13 20l8-8M16.2 17l5.8 11" stroke="url(#ka2)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M24.5 17.5a2.6 2.6 0 1 1 4.6 1.7l-4.8 5.3h5.4" stroke="#F7F9FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="20" cy="2" r="1.6" fill="#00D4FF" /><circle cx="35.6" cy="29" r="1.6" fill="#8B5CF6" /><circle cx="4.4" cy="29" r="1.6" fill="#386BFF" />
    </svg>
  );
}
