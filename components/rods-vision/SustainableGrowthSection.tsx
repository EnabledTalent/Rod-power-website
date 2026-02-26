import Image from "next/image";

const priorities = [
  {
    title: "Enhance Community Policing Efforts",
    lines: [
      "Access to nature is vital. I will expand and improve parks",
      "so every Brampton neighborhood enjoys them.",
    ],
  },
  {
    title: "Increase Funding for Neighborhood Watch Programs",
    lines: [
      "Growth is important, but must balance with the",
      "environment.",
    ],
  },
  {
    title: "Invest in Better Lighting and Infrastructure",
    lines: [
      "Brampton can lead in sustainability. I will support initiatives",
      "reducing carbon footprint and setting a positive example.",
    ],
  },
];

export default function SustainableGrowthSection() {
  return (
    <section className="w-full bg-white px-4 pt-6 pb-12 md:px-8 md:pb-20">
      <div className="mx-auto grid w-full max-w-[1360px] items-start gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <h2 className="text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#123657] md:text-[40px] font-[family-name:var(--font-inter)]">
            Sustainable Growth & A
            <br />
            <span className="text-[#d8312b]">Greener Brampton</span>
          </h2>
          <p className="mt-2.5 max-w-[560px] text-[15px] leading-[1.45] text-[#6d7f92] md:text-[17px] font-[family-name:var(--font-inter)]">
            We must protect our environment for future generations.
            <br className="hidden md:block" />
            I am committed to sustainable growth that respects
            <br className="hidden md:block" />
            Brampton&apos;s natural heritage.
          </p>

          <div className="relative mx-auto mt-4 w-full max-w-[420px] pt-1 md:hidden">
            <div className="overflow-hidden rounded-[12px]">
              <Image
                src="/assets/A clear vision/Safer streets for every family/image on top.png"
                alt="Rod at podium"
                width={668}
                height={642}
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="absolute right-0 bottom-[-22px] w-[150px] overflow-hidden rounded-[10px] border-2 border-white shadow-[0_10px_20px_rgba(0,0,0,0.16)]">
              <Image
                src="/assets/A clear vision/Safer streets for every family/image below.png"
                alt="Rod holding jersey"
                width={433}
                height={433}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-10 max-w-[500px] space-y-3 md:mt-6 md:space-y-4">
            {priorities.map((item) => (
              <article
                key={item.title}
                className="w-full rounded-[12px] border border-[#e4e8ec] border-l-[5px] border-l-[#d8312b] bg-white px-5 py-4"
              >
                <h3 className="text-[16px] font-semibold leading-[1.2] text-[#173652] md:text-[18px] font-[family-name:var(--font-inter)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.4] text-[#6d7f92] md:text-[15px] font-[family-name:var(--font-inter)]">
                  {item.lines.map((line) => (
                    <span key={line}>
                      {line}
                      <br className="hidden md:block" />
                    </span>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="relative mx-auto hidden w-full max-w-[500px] pt-1 md:block">
          <div className="overflow-hidden rounded-[12px]">
            <Image
              src="/assets/A clear vision/Safer streets for every family/image on top.png"
              alt="Rod at podium"
              width={668}
              height={642}
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="absolute right-0 bottom-[-30px] w-[180px] overflow-hidden rounded-[10px] border-2 border-white shadow-[0_10px_20px_rgba(0,0,0,0.16)] md:right-[-12px] md:w-[240px]">
            <Image
              src="/assets/A clear vision/Safer streets for every family/image below.png"
              alt="Rod holding jersey"
              width={433}
              height={433}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
