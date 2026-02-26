import Image from "next/image";

const valueCards = [
  {
    title: "Compassion First",
    subtitle: "Leading with empathy and understanding in every decision.",
    line: "Compassion First. Community Always.",
    icon: "/assets/About/Guided by family/Compassion first.svg",
  },
  {
    title: "Community Unity",
    subtitle: "Bringing people together across all backgrounds and beliefs.",
    line: "Community Unity. Stronger Together Always.",
    icon: "/assets/About/Guided by family/community unity.svg",
  },
  {
    title: "Integrity Always",
    subtitle: "Transparent, honest, and accountable leadership you can trust.",
    line: "Integrity Always. Serving Brampton First.",
    icon: "/assets/About/Guided by family/integrity always.svg",
  },
];

export default function GuidedByFamilySection() {
  return (
    <section className="w-full bg-[#f8fafb] px-5 py-20 md:px-8 md:py-32">
      <div className="mx-auto grid w-full max-w-[1300px] items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <h2 className="text-[36px] font-bold leading-[1.1] tracking-[-0.03em] text-[#122f4a] font-[family-name:var(--font-inter)] md:text-[54px]">
            Guided by <span className="text-[#d8312b]">Family</span> and
            <br />
            <span className="text-[#d8312b]">Community Values</span>
          </h2>

          <div className="mt-10 space-y-6 text-[16px] leading-[1.65] text-[#5b6b7d] font-[family-name:var(--font-inter)] md:text-[19px]">
            <p>
              Family is the foundation of everything I do. The values I
              <br className="hidden md:block" /> learned at home—integrity, compassion, and
              <br className="hidden md:block" /> perseverance—guide my work every single day. My
              <br className="hidden md:block" /> family reminds me why I serve: to create a better future
              <br className="hidden md:block" /> for all our children.
            </p>
            <p>
              These same values drive my commitment to every family
              <br className="hidden md:block" /> in Brampton. Whether you&apos;re a single parent working
              <br className="hidden md:block" /> multiple jobs, new immigrants building a new life, or
              <br className="hidden md:block" /> seniors who&apos;ve called this city home for decades, your
              <br className="hidden md:block" /> well-being matters to me.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {valueCards.map((card) => (
            <article
              key={card.title}
              className="relative overflow-hidden rounded-[20px] bg-white p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)]"
            >
              {/* Red Accent Bar */}
              <div className="absolute top-[15%] bottom-[15%] left-0 w-[6px] rounded-r-full bg-[#d8312b]" />

              <div className="flex items-start gap-4 pl-4">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <div>
                  <h3 className="text-[19px] font-bold leading-none text-[#122f4a] font-[family-name:var(--font-inter)] md:text-[21px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.45] text-[#6a7d90] font-[family-name:var(--font-inter)] md:text-[15px]">
                    {card.subtitle}
                  </p>
                </div>
              </div>
              <p className="mt-4 pl-4 text-[13px] leading-none text-[#94a3b8] font-[family-name:var(--font-inter)]">
                {card.line}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
