"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const images = [
    {
        id: 1,
        src: "/assets/homepage/in-the-heart-of-our-community/1st image.png",
        title: "Engaging the community",
        description: "Listening to residents and ensuring every voice is heard",
    },
    {
        id: 2,
        src: "/assets/homepage/in-the-heart-of-our-community/Image2.png",
        title: "Supporting initiatives",
        description: "Backing programs that strengthen our local neighborhoods",
    },
    {
        id: 3,
        src: "/assets/homepage/in-the-heart-of-our-community/3rd image.png",
        title: "Working with local leaders",
        description: "Collaborating with community leaders to address neighborhood priorities",
    },
    {
        id: 4,
        src: "/assets/homepage/in-the-heart-of-our-community/Image4.png",
        title: "Building partnerships",
        description: "Fostering relationships that drive progress for Brampton",
    },
    {
        id: 5,
        src: "/assets/homepage/in-the-heart-of-our-community/Image5.png",
        title: "Celebrating success",
        description: "Recognizing the achievements of our diverse community",
    },
];

export default function MoreThanATitleSection() {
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
        <section className="w-full bg-white px-4 pt-20 pb-28 md:px-6 md:pt-28 md:pb-36">
            <div className="mx-auto w-full max-w-[1460px]">
                <h2 className="mx-auto text-center text-[36px] font-bold leading-none tracking-[-0.04em] text-[#0B2D4A] font-[family-name:var(--font-inter)] md:max-w-[900px] md:text-[52px]">
                    More Than a Title
                </h2>
                <p className="mx-auto mt-4 text-center text-[18px] font-bold italic text-[#d8312b] font-[family-name:var(--font-inter)] md:text-[22px]">
                    A Partner in Our Community
                </p>
                <p className="mx-auto mt-4 max-w-[1200px] text-center text-[18px] leading-[1.6] tracking-tight text-[#6a7d90] font-[family-name:var(--font-inter)] md:text-[21px]">
                    Leadership means being present, engaged, and accountable.
                    <br className="hidden md:block" />
                    Here&apos;s how I work alongside you every day.
                </p>

                <div className="mt-16 flex items-center justify-center">
                    {/* Left Outer - exactly matching original wrapper classes */}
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

                    {/* Center Focal Point */}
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
                                    <Image src={getImage(0).src} alt="Rod working with leaders" fill className="object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent pt-32" />
                                    <div className="absolute right-6 bottom-8 left-6 font-[family-name:var(--font-inter)]">
                                        <h4 className="text-[18px] font-bold text-white md:text-[22px]">
                                            {getImage(0).title}
                                        </h4>
                                        <p className="mt-2 text-[13px] leading-[1.35] font-medium text-white/90 md:text-[15px]">
                                            {getImage(0).description}
                                        </p>
                                    </div>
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
                        className="cursor-pointer text-[28px] text-[#d8312b] transition-all hover:scale-110 active:scale-90"
                    >
                        <svg width="32" height="24" viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M30 12H2M2 12L12 2M2 12L12 22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button
                        onClick={handleNext}
                        aria-label="Next"
                        className="cursor-pointer group flex h-14 w-14 items-center justify-center rounded-full bg-[#d8312b] transition-all hover:scale-110 hover:shadow-lg active:scale-95"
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
