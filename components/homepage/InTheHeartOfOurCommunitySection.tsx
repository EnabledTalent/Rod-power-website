"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  {
    id: 1,
    src: "/assets/homepage/in-the-heart-of-our-community/1st image.png",
    caption: "Rod engaging with local families to hear their priorities firsthand.",
  },
  {
    id: 2,
    src: "/assets/homepage/in-the-heart-of-our-community/Image2.png",
    caption: "Supporting community initiatives that bring neighbors together.",
  },
  {
    id: 3,
    src: "/assets/homepage/in-the-heart-of-our-community/3rd image.png",
    caption: "Celebrating the grand opening of a new local business on Main Street",
  },
  {
    id: 4,
    src: "/assets/homepage/in-the-heart-of-our-community/Image4.png",
    caption: "Building bridges between Brampton's diverse and vibrant neighborhoods.",
  },
  {
    id: 5,
    src: "/assets/homepage/in-the-heart-of-our-community/Image5.png",
    caption: "Listening to the concerns and ideas of every resident in the city.",
  },
];

export default function InTheHeartOfOurCommunitySection() {
  const [currentIndex, setCurrentIndex] = useState(2); // Start with 3rd image

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const getImage = (offset: number) => {
    const index = (currentIndex + offset + images.length) % images.length;
    return images[index];
  };

  return (
    <section className="w-full bg-[#fbfbfb] px-4 pt-16 pb-24 md:px-6 md:pt-20 md:pb-32">
      <div className="mx-auto w-full max-w-[1460px]">
        <h2 className="mx-auto text-center text-[36px] font-bold leading-none tracking-[-0.04em] text-[#0B2D4A] font-[family-name:var(--font-inter)] md:max-w-[900px] md:text-[52px]">
          In the Heart of Our <span className="text-[#ce352b]">Community</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[1200px] text-center text-[18px] leading-[1.6] tracking-tight text-[#6a7d90] font-[family-name:var(--font-inter)] md:text-[22px]">
          From local businesses to community events, Rod is proud to stand with the people who
          <br className="hidden md:block" /> make Brampton home.
        </p>

        <div className="mt-16 flex items-center justify-center">
          {/* Left Outer - using exact classes for the wrapper */}
          <div className="hidden md:block relative z-10 h-[220px] w-[160px] overflow-hidden rounded-[15px] shadow-xl md:h-[280px] md:w-[210px]">
            <AnimatePresence>
              <motion.div
                key={getImage(-2).id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Image src={getImage(-2).src} alt="Community moment" fill className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left Inner */}
          <div className="hidden md:block relative z-20 -ml-16 h-[260px] w-[190px] overflow-hidden rounded-[15px] border-2 border-white/10 shadow-2xl md:-ml-28 md:h-[325px] md:w-[245px]">
            <AnimatePresence>
              <motion.div
                key={getImage(-1).id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Image src={getImage(-1).src} alt="Community moment" fill className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center */}
          <div className="relative z-30 overflow-hidden rounded-[20px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] md:-ml-12 md:-mr-12">
            <div className="relative h-[380px] w-[280px] md:h-[476px] md:w-[360px]">
              <AnimatePresence>
                <motion.div
                  key={getImage(0).id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <Image src={getImage(0).src} alt="Rod at community event" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pt-32" />
                  <p className="absolute right-6 bottom-8 left-6 text-[13px] leading-[1.35] font-medium text-white font-[family-name:var(--font-inter)] md:text-[15px]">
                    {getImage(0).caption}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Inner */}
          <div className="hidden md:block relative z-20 -mr-8 h-[260px] w-[190px] overflow-hidden rounded-[15px] border-2 border-white/10 shadow-2xl md:-mr-12 md:h-[325px] md:w-[245px]">
            <AnimatePresence>
              <motion.div
                key={getImage(1).id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Image src={getImage(1).src} alt="Community moment" fill className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Outer */}
          <div className="hidden md:block relative z-10 -ml-12 h-[220px] w-[160px] overflow-hidden rounded-[15px] shadow-xl md:-ml-18 md:h-[280px] md:w-[210px]">
            <AnimatePresence>
              <motion.div
                key={getImage(2).id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Image src={getImage(2).src} alt="Community moment" fill className="object-cover object-right" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center gap-8">
          <button
            onClick={handlePrev}
            aria-label="Previous"
            className="cursor-pointer text-[28px] text-[#ce352b] transition-all hover:scale-110 active:scale-90"
          >
            <svg width="32" height="24" viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M30 12H2M2 12L12 2M2 12L12 22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            aria-label="Next"
            className="cursor-pointer group flex h-14 w-14 items-center justify-center rounded-full bg-[#ce352b] transition-all hover:scale-110 hover:shadow-lg active:scale-95"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="translate-x-0.5">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
