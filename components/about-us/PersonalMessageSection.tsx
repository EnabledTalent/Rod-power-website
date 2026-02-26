"use client";

import Image from "next/image";
import { useState } from "react";

const INSTAGRAM_EMBED_URL = "https://www.instagram.com/p/DUePuFSD_5K/embed";

export default function PersonalMessageSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="w-full bg-[#f8fafb] px-5 pt-14 pb-16 md:px-8 md:pt-20 md:pb-20">
      <div className="mx-auto w-full max-w-[1300px]">
        <h2 className="text-center text-[36px] font-bold leading-none tracking-[-0.03em] text-[#123657] md:text-[56px] font-[family-name:var(--font-inter)]">
          A Personal Message
        </h2>
        <p className="mx-auto mt-4 max-w-[760px] text-center text-[16px] leading-[1.5] text-[#6a7d90] md:text-[24px] font-[family-name:var(--font-inter)]">
          Hear directly from me about my vision for our community.
        </p>

        <div className="relative mx-auto mt-8 w-full max-w-[980px] overflow-hidden rounded-[16px] md:mt-10 md:rounded-[24px]">
          <div className="relative aspect-[16/9] w-full">
            {isPlaying ? (
              <iframe
                src={`${INSTAGRAM_EMBED_URL}?autoplay=1&muted=1`}
                title="A Personal Message"
                className="h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                <Image
                  src="/assets/About/personal-message/video thumbnail.png"
                  alt="Video thumbnail"
                  fill
                  className="object-cover"
                  priority
                />
                <button
                  type="button"
                  aria-label="Play personal message"
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 m-auto h-[70px] w-[70px] transition-transform hover:scale-105 active:scale-95 md:h-[90px] md:w-[90px]"
                >
                  <Image
                    src="/assets/About/personal-message/play.png"
                    alt="Play button"
                    fill
                    className="object-contain"
                  />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
