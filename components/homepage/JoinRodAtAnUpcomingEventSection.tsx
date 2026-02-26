import Image from "next/image";
import type { ReactNode } from "react";

const events = [
  {
    title: "Community BBQ at Gage Park",
    description: (
      <>
        Join us for a fun-filled Community BBQ at Gage
        <br className="hidden md:block" /> Park! Enjoy delicious food, games.
      </>
    ),
    date: "March 15, 2026",
    location: "Gage Park",
    image: "/assets/homepage/join-rod-at-an-upcoming-event/Community BBQ.png",
    alt: "Community BBQ event",
  },
  {
    title: "Town Hall Meeting - Your Voice Matters",
    description: (
      <>
        join the conversation, share your concerns, and
        <br className="hidden md:block" /> help shape decisions that impact our community.
      </>
    ),
    date: "March 20, 2026",
    location: "Art Gallery",
    image: "/assets/homepage/join-rod-at-an-upcoming-event/Town Hall meeting.png",
    alt: "Town hall meeting event",
  },
  {
    title: "Volunteer Training Session",
    description: (
      <>
        Learn how to support the campaign and make a
        <br className="hidden md:block" /> difference.
      </>
    ),
    date: "March 22, 2026",
    location: "Memorial Park",
    image: "/assets/homepage/join-rod-at-an-upcoming-event/Volunteer Training.png",
    alt: "Volunteer training event",
  },
];

type JoinRodAtAnUpcomingEventSectionProps = {
  title?: ReactNode;
  mobileCompact?: boolean;
};

export default function JoinRodAtAnUpcomingEventSection({
  title,
  mobileCompact = false,
}: JoinRodAtAnUpcomingEventSectionProps) {
  return (
    <section className={`w-full bg-white px-4 md:px-6 md:pt-20 ${mobileCompact ? "pt-10 pb-14" : "pt-16 pb-20"}`}>
      <div className="mx-auto w-full max-w-[1460px]">
        <h2 className={`text-center font-bold leading-none tracking-[-0.03em] text-[#0B2D4A] font-[family-name:var(--font-inter)] md:text-[54px] ${mobileCompact ? "text-[30px]" : "text-[36px]"}`}>
          {title ?? "Join Rod at an Upcoming Event"}
        </h2>
        <p className={`mx-auto max-w-[780px] text-center text-[15px] leading-[1.6] text-[#6a7d90] font-[family-name:var(--font-inter)] md:text-[18px] ${mobileCompact ? "mt-4" : "mt-6"}`}>
          I believe the best conversations happen face-to-face. Join me at one of these upcoming
          events to share your ideas, ask questions, and help shape the future of our community.
        </p>

        <div className={`grid gap-6 md:grid-cols-3 ${mobileCompact ? "mt-8" : "mt-12"}`}>
          {events.map((event) => (
            <article
              key={event.title}
              className="group overflow-hidden rounded-[18px] border border-[#eaedf1] bg-white transition-all hover:shadow-xl"
            >
              <div className={`relative w-full overflow-hidden ${mobileCompact ? "h-[250px]" : "h-[320px]"}`}>
                <Image
                  src={event.image}
                  alt={event.alt}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className={`px-6 pt-6 ${mobileCompact ? "pb-6" : "pb-8"}`}>
                <h3 className={`font-bold leading-[1.2] text-[#0B2D4A] font-[family-name:var(--font-inter)] ${mobileCompact ? "text-[18px]" : "text-[20px]"}`}>
                  {event.title}
                </h3>
                <p className={`mt-3 min-h-[54px] text-[14px] leading-[1.5] text-[#6a7d90] font-[family-name:var(--font-inter)] ${mobileCompact ? "text-[13px]" : ""}`}>
                  {event.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#6a7d90] font-[family-name:var(--font-inter)]">
                  <div className="flex items-center gap-1.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{event.location}</span>
                  </div>
                </div>

                <button className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-[#0B2D4A] text-[14px] font-bold text-white transition-all hover:bg-[#123657] hover:shadow-lg active:scale-[0.98] font-[family-name:var(--font-inter)]">
                  View Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
