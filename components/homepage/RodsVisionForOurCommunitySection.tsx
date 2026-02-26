import Image from "next/image";

const visionCards = [
  {
    src: "/assets/homepage/rods-vision-for-our-community/Safer streets.svg",
    alt: "Safer Streets",
    title: "Safer Streets",
    lines: [
      "Every family deserves to feel safe \u2014 at",
      "home, at school, and in our public spaces.",
      "Rod is committed to community policing,",
      "neighborhood safety programs, and smart",
      "infrastructure investments.",
    ],
  },
  {
    src: "/assets/homepage/rods-vision-for-our-community/stronger communities.svg",
    alt: "Stronger Communities",
    title: "Stronger Communities",
    lines: [
      "Brampton's strength is its people.",
      "Supporting local businesses, creating good",
      "jobs, and investing in shared spaces helps",
      "bring neighbors together.",
    ],
  },
  {
    src: "/assets/homepage/rods-vision-for-our-community/a greener future.svg",
    alt: "A Greener Future",
    title: "A Greener Future",
    lines: [
      "Protecting our environment today ensures a",
      "healthier Brampton tomorrow. Rod supports",
      "responsible growth, expanded green",
      "spaces, and sustainable city planning.",
    ],
  },
];

export default function RodsVisionForOurCommunitySection() {
  return (
    <section className="w-full bg-white px-4 pt-16 pb-24 md:px-6 md:pt-32 md:pb-48">
      <div className="mx-auto w-full max-w-[1460px]">
        <h2 className="text-center text-[34px] font-bold leading-[1.05] tracking-[-0.03em] text-[#123657] md:text-[56px] font-[family-name:var(--font-inter)]">
          Rod&apos;s <span className="text-[#d8312b]">Vision</span> for Our Community
        </h2>

        <div className="mt-8 grid gap-3 md:mt-12 md:gap-4 md:grid-cols-3">
          {visionCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[12px] border border-[#d9dfe5] bg-white px-4 py-4 text-center md:px-6 md:py-5 md:text-left"
            >
              <Image
                src={card.src}
                alt={card.alt}
                width={54}
                height={54}
                className="mx-auto mb-3 h-[44px] w-[44px] object-contain md:mx-0 md:mb-4 md:h-[54px] md:w-[54px]"
              />
              <h3 className="text-[22px] font-semibold leading-tight text-[#122f4a] md:text-[28px] font-[family-name:var(--font-inter)]">
                {card.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.45] text-[#677b8f] md:mt-3 md:text-[16px] font-[family-name:var(--font-inter)]">
                {card.lines.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
