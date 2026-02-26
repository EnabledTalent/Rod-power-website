"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ComingSoonModal from "@/components/shared/ComingSoonModal";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Rod", href: "/about-us" },
  { label: "Rod's vision", href: "/rods-vision" },
  { label: "Community Hub", href: "#", comingSoon: true },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "#", comingSoon: true },
];

export default function SiteFooter() {
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, item: any) => {
    if (item.comingSoon) {
      e.preventDefault();
      setIsComingSoonOpen(true);
    }
  };

  return (
    <footer className="w-full bg-[#eceff2] px-4 pt-10 pb-10 md:px-6 md:pt-14 md:pb-8">
      <div className="mx-auto w-full max-w-[1460px]">
        <div className="grid gap-8 md:gap-10 md:grid-cols-[1.2fr_0.8fr_1fr_1.2fr]">
          <div className="text-center md:pl-24 md:text-left">
            <h3 className="text-[28px] font-bold leading-none text-[#242a31] font-[family-name:var(--font-inter)]">ROD POWER</h3>
            <p className="mx-auto mt-4 max-w-[360px] text-[14px] leading-[1.5] text-[#687887] md:mx-0 font-[family-name:var(--font-inter)]">
              Strong local leadership
              <br />
              focused on community safety,
              <br />
              engagement, and building a
              <br />
              better Brampton.
            </p>
            <div className="mt-5 flex items-center justify-center gap-4 md:justify-start">
              <a href="https://twitter.com/RodPower7_8" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-80">
                <Image src="/assets/homepage/footer/twitter icon.svg" alt="Twitter" width={24} height={24} className="h-6 w-6" />
              </a>
              <a href="https://www.facebook.com/rodpowerbrampton" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-80">
                <Image src="/assets/homepage/footer/facebook.svg" alt="Facebook" width={24} height={24} className="h-6 w-6" />
              </a>
              <a href="https://www.instagram.com/rodpowerbrampton" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-80">
                <Image src="/assets/homepage/footer/instagram.svg" alt="Instagram" width={24} height={24} className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div className="text-center md:text-left">
            <ul className="space-y-2 text-[14px] text-[#4c5d6d] md:space-y-3 font-[family-name:var(--font-inter)]">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className="hover:text-[#123657]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center text-[14px] leading-[1.8] text-[#4c5d6d] md:text-left font-[family-name:var(--font-inter)]">
            <h4 className="mb-4 text-[14px] font-semibold text-[#242a31] font-[family-name:var(--font-inter)]">Contact</h4>
            <div className="flex flex-col">
              <p>2 Wellington St. West</p>
              <p className="mt-2 font-normal leading-[26.26px] tracking-[0px] text-[#191D23] font-[family-name:var(--font-poppins)]">
                Brampton, ON L6Y 4R2
              </p>
              <p className="mt-2">905-874-2671</p>
              <p className="mt-2">rod.power@brampton.ca</p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[320px] rounded-[10px] bg-[#0d3456] px-5 py-4 text-white md:justify-self-start md:-ml-8 md:mx-0 md:max-w-[300px]">
            <h4 className="text-[16px] font-semibold font-[family-name:var(--font-inter)]">Join Our Newsletter</h4>
            <div className="mt-4 flex h-11 items-center overflow-hidden rounded-full bg-white">
              <input
                type="email"
                placeholder="Your email address"
                className="h-full min-w-0 flex-1 rounded-full px-3 text-[12px] text-[#6a7d90] outline-none placeholder:text-[#6a6a6a]"
              />
              <button className="h-full w-[120px] shrink-0 rounded-full bg-[#d8312b] text-[12px] font-semibold text-white">Subscribe</button>
            </div>
            <p className="mt-3 text-[12px] leading-[1.4] text-white/70 font-[family-name:var(--font-inter)]">
              * Will send you weekly updates for your better tool management.
            </p>
          </div>
        </div>

      </div>
      <ComingSoonModal isOpen={isComingSoonOpen} onClose={() => setIsComingSoonOpen(false)} />
    </footer>
  );
}
