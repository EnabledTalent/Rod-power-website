import Image from "next/image";

const priorities = [
  {
    title: 'Launch a "Shop Local" Initiative',
    lines: [
      "Supporting local businesses strengthens our community. I",
      "will launch a 'Shop Local' campaign to keep dollars local.",
    ],
  },
  {
    title: "Cut Red Tape for Entrepreneurs",
    lines: [
      "Starting and growing a business should be simple. I will",
      "streamline permits, making it easier to create jobs.",
    ],
  },
  {
    title: "Advocate for Job-Creating Investments",
    lines: [
      "Brampton needs more good-paying jobs. I will attract",
      "investments in tech, manufacturing, and green energy.",
    ],
  },
];

const miniItems = [
  { title: "Small Business Growth Grants", subtitle: "Supporting startups and expansions" },
  { title: "Streamlined Permits Program", subtitle: "Streamlined Permits Program" },
  { title: "Green Energy Investments", subtitle: "Attracting sustainable industries" },
];

export default function ThrivingLocalEconomySection() {
  return (
    <section className="w-full bg-white px-4 py-12 md:px-8 md:py-20">
      <div className="mx-auto grid w-full max-w-[1360px] items-start gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="relative min-h-[320px] overflow-hidden md:min-h-[610px] md:overflow-visible">
          <Image
            src="/assets/A clear vision/a thriving local economy/block behind woman.png"
            alt="Background shape"
            width={516}
            height={619}
            className="absolute left-6 top-8 h-auto w-[300px] md:left-10 md:top-12 md:w-[380px]"
          />
          <Image
            src="/assets/A clear vision/a thriving local economy/woman.png"
            alt="Business professional"
            width={428}
            height={722}
            className="absolute left-2 top-0 h-auto w-[220px] md:left-12 md:w-[320px]"
          />

          <div className="absolute right-0 bottom-2 w-[210px] rounded-[14px] bg-white p-3 shadow-[0_14px_30px_rgba(0,0,0,0.14)] md:right-16 md:bottom-20 md:w-[320px] md:p-6">
            <h3 className="whitespace-nowrap text-[15px] font-semibold leading-none text-[#171d47] md:text-[20px] font-[family-name:var(--font-inter)]">
              1000+ Residents impacted
            </h3>

            <div className="mt-3 space-y-3 md:mt-5 md:space-y-4">
              {miniItems.map((item) => (
                <div key={item.title} className="flex items-start gap-2.5 md:gap-3.5">
                  <Image
                    src="/assets/About/journey of service/icons.svg"
                    alt=""
                    width={36}
                    height={36}
                    className="mt-0.5 h-[30px] w-[30px] shrink-0 md:h-[36px] md:w-[36px]"
                  />
                  <div>
                    <p className="text-[12px] font-semibold leading-none text-[#171d47] md:text-[16px] font-[family-name:var(--font-inter)]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[10px] leading-none text-[#6f7580] md:text-[11px] font-[family-name:var(--font-inter)]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#123657] md:text-[48px] font-[family-name:var(--font-inter)]">
            A Thriving <span className="text-[#d8312b]">Local Economy</span>
          </h2>
          <p className="mt-3 max-w-[560px] text-[15px] leading-[1.45] text-[#6d7f92] md:text-[17px] font-[family-name:var(--font-inter)]">
            Local businesses are Brampton&apos;s backbone. I&apos;m
            <br className="hidden md:block" />
            committed to supporting growth, creating jobs, and
            <br className="hidden md:block" />
            ensuring residents have stable employment.
          </p>

          <div className="mt-5 max-w-[540px] space-y-3 md:mt-6 md:space-y-4">
            {priorities.map((item) => (
              <article
                key={item.title}
                className="w-full rounded-[12px] border border-[#e4e8ec] border-l-[5px] border-l-[#d8312b] bg-white px-5 py-4"
              >
                <h3 className="text-[16px] font-semibold leading-[1.2] text-[#173652] md:text-[17px] font-[family-name:var(--font-inter)]">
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
      </div>
    </section>
  );
}
