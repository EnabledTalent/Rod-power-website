import Image from "next/image";

const priorities = [
  {
    title: "Enhance Community Policing Efforts",
    lines: [
      "I will strengthen trust with Peel Regional Police by",
      "expanding community policing and preventing issues early.",
    ],
  },
  {
    title: "Increase Funding for Neighborhood Watch Programs",
    lines: [
      "I will properly fund neighborhood watch programs to",
      "empower residents and reduce crime.",
    ],
  },
  {
    title: "Invest in Better Lighting and Infrastructure",
    lines: [
      "I will invest in lighting, sidewalks, and park infrastructure to",
      "keep every Brampton neighborhood safe, welcoming.",
    ],
  },
];

export default function SaferStreetsForEveryFamilySection() {
  return (
    <section className="w-full bg-white px-4 pt-12 pb-12 md:px-8 md:pt-24 md:pb-16">
      <div className="mx-auto grid w-full max-w-[1360px] items-start gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <h2 className="text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#123657] md:text-[40px] font-[family-name:var(--font-inter)]">
            <span className="text-[#d8312b]">Safer Streets</span> for Every Family
          </h2>

          <div className="relative mx-auto mt-4 w-full max-w-[440px] pt-1 md:hidden">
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

          <p className="mt-10 max-w-[560px] text-[15px] leading-[1.45] text-[#6d7f92] md:mt-2.5 md:text-[17px] font-[family-name:var(--font-inter)]">
            Safety is fundamental. Every resident deserves security
            <br className="hidden md:block" />
            at home and in their neighborhood, where families can
            <br className="hidden md:block" />
            thrive confidently without fear.
          </p>

          <div className="mt-5 max-w-[500px] space-y-3 md:mt-6 md:space-y-4">
            {priorities.map((item) => (
              <article
                key={item.title}
                className="w-full rounded-[10px] border border-[#e4e8ec] border-l-[4px] border-l-[#d8312b] bg-white px-4 py-3"
              >
                <h3 className="text-[17px] font-semibold leading-[1.2] text-[#173652] md:text-[18px] font-[family-name:var(--font-inter)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.4] text-[#6d7f92] md:text-[15px] font-[family-name:var(--font-inter)]">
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
