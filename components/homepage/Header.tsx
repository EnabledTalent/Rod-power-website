"use client";

import { useState } from "react";
import Link from "next/link";
import ComingSoonModal from "@/components/shared/ComingSoonModal";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about-us" },
  { label: "ROD'S VISION", href: "/rods-vision" },
  { label: "COMMUNITY HUB", href: "#", comingSoon: true },
  { label: "GET INVOLVED", href: "/get-involved" },
  { label: "CONTACT", href: "#", comingSoon: true },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, item: any) => {
    if (item.comingSoon) {
      e.preventDefault();
      setIsComingSoonOpen(true);
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-[100] border-b border-white/15 bg-[#0B2D4A] px-6 py-5 lg:px-12">
      <div className="relative flex items-center justify-between gap-4 lg:justify-center lg:gap-12">
        {/* Logo */}
        <div className="hidden flex-none text-[18px] font-black tracking-tighter text-white lg:block font-[family-name:var(--font-inter)]">ROD POWER</div>

        <div className="flex items-center gap-2 lg:hidden">
          <button className="rounded-full bg-[#d8312b] px-4 py-2 text-[11px] font-bold text-white shadow-lg shadow-black/10">
            Volunteer
          </button>
          <button className="rounded-full bg-[#d8312b] px-4 py-2 text-[11px] font-bold text-white shadow-lg shadow-black/10">
            Donate Now
          </button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/35 text-white lg:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Group: Pill + Buttons */}
        <div className="hidden items-center gap-8 lg:flex">
          <nav>
            <ul className="flex items-center gap-10 rounded-full border border-white/60 bg-[#0F3A5C] px-12 py-3.5 text-[11px] font-[600] uppercase tracking-wider text-white font-[family-name:var(--font-jost)]">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className="transition-all hover:text-white/70"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <button className="rounded-full bg-[#d8312b] px-8 py-2.5 text-[12px] font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-lg shadow-black/10">
              Volunteer
            </button>
            <button className="rounded-full bg-[#d8312b] px-8 py-2.5 text-[12px] font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-lg shadow-black/10">
              Donate Now
            </button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <div className="absolute right-4 top-[58px] z-[120] w-[200px] rounded-[10px] border border-white/20 bg-[#0F3A5C] p-2 shadow-[0_10px_30px_rgba(0,0,0,0.28)] lg:hidden">
          <nav>
            <ul className="text-right text-[11px] font-semibold uppercase tracking-wider text-white font-[family-name:var(--font-jost)]">
              {navItems.map((item) => (
                <li key={item.label} className="border-b border-white/10 last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className="block px-2 py-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}

      <ComingSoonModal isOpen={isComingSoonOpen} onClose={() => setIsComingSoonOpen(false)} />
    </header>
  );
}
