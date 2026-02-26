import Image from "next/image";

const options = [
  { label: "Safer streets", selected: true },
  { label: "A thriving local economy", selected: false },
  { label: "A greener brampton", selected: false },
  { label: "Other", selected: false },
];

export default function TopPrioritySection() {
  return (
    <section className="w-full bg-gradient-to-b from-white from-[50%] to-[#eceff2] to-[50%] px-4 py-8 md:px-8 md:py-20">
      <div className="mx-auto w-full max-w-[1080px] rounded-[18px] bg-[#0d3456] px-4 py-8 shadow-[0_30px_60px_rgba(0,0,0,0.18)] md:rounded-[24px] md:px-12 md:py-12">
        <div className="mx-auto max-w-[900px]">
          <div className="relative flex items-center justify-center">
            {/* Left Accent */}
            <div className="absolute left-[-25px] hidden items-center lg:flex xl:left-[-75px]">
              <Image
                src="/assets/homepage/be-a-part-of-change/left red thing.png"
                alt=""
                width={160}
                height={10}
                className="h-auto w-[120px] xl:w-[160px]"
              />
            </div>

            <h2 className="z-10 px-2 text-center text-[22px] font-bold leading-[1.1] tracking-[-0.03em] text-white md:px-4 md:text-[38px] font-[family-name:var(--font-inter)]">
              What&apos;s Your Top Priority for Brampton?
            </h2>

            {/* Right Accent */}
            <div className="absolute right-[-25px] hidden items-center lg:flex xl:right-[-75px]">
              <Image
                src="/assets/homepage/be-a-part-of-change/right red thing.png"
                alt=""
                width={160}
                height={10}
                className="h-auto w-[120px] xl:w-[160px]"
              />
            </div>
          </div>

          <p className="mx-auto mt-4 max-w-[680px] text-center text-[14px] leading-[1.55] text-white/80 md:mt-5 md:text-[17px] font-[family-name:var(--font-inter)]">
            I want to hear from you. What matters most to you as we work
            <br className="hidden md:block" />
            together to build Brampton&apos;s future? Share your thoughts below.
          </p>

          <div className="mx-auto mt-7 max-w-[480px] space-y-2.5 md:mt-10 md:space-y-3">
            {options.map((option) => (
              <button
                key={option.label}
                className={`flex h-11 w-full items-center gap-3 rounded-full px-5 text-left text-[14px] font-medium transition-all md:h-12 md:gap-4 md:px-7 md:text-[16px] font-[family-name:var(--font-inter)] ${option.selected
                  ? "border border-[#d8312b]/60 bg-[#163a5d] text-white shadow-[0_0_15px_rgba(216,49,43,0.15)]"
                  : "border border-white/5 bg-[#143656] text-white/80 hover:bg-[#1a4066]"
                  }`}
              >
                <div
                  className={`flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full border md:h-[18px] md:w-[18px] ${option.selected ? "border-[#d8312b] bg-[#d8312b]/10" : "border-white/30"
                    }`}
                >
                  {option.selected && (
                    <div className="h-2 w-2 rounded-full bg-[#d8312b]" />
                  )}
                </div>
                {option.label}
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-center md:mt-10">
            <button className="w-full max-w-[260px] rounded-full bg-[#d8312b] px-8 py-2.5 text-[14px] font-bold text-white transition-all hover:bg-[#c12a24] hover:shadow-lg active:scale-95 md:w-auto md:max-w-none md:px-10 md:py-3 md:text-[16px] font-[family-name:var(--font-inter)]">
              Submit your Response
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
