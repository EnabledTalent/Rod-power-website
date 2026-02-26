import Image from "next/image";

export default function BeAPartOfChangeSection() {
  return (
    <section className="relative z-50 w-full bg-gradient-to-b from-white from-[55%] to-[#eceff2] to-[55%] px-4 pt-14 pb-20 md:px-6 md:pt-24 md:pb-32">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 rounded-[20px] bg-[#0B2D4A] px-5 py-8 md:gap-10 md:rounded-[30px] md:px-10 md:py-14 lg:grid-cols-[1fr_320px] shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        <div className="text-white">
          <div className="flex items-center justify-center gap-3 overflow-visible md:-ml-10 md:justify-start md:gap-4">
            <Image
              src="/assets/homepage/be-a-part-of-change/left red thing.png"
              alt="Left red accent"
              width={100}
              height={12}
              className="hidden h-auto w-[80px] shrink-0 md:block md:w-[100px]"
            />
            <h2 className="text-center text-[30px] font-bold leading-none tracking-[-0.03em] md:text-[52px] md:whitespace-nowrap font-[family-name:var(--font-inter)]">
              Be a Part of Change
            </h2>
            <Image
              src="/assets/homepage/be-a-part-of-change/right red thing.png"
              alt="Right red accent"
              width={300}
              height={12}
              className="hidden h-auto w-[150px] shrink-0 md:block md:w-[300px]"
            />
          </div>

          <p className="mt-6 max-w-[780px] text-center text-[14px] leading-[1.6] text-white/90 md:mt-8 md:ml-14 md:text-left md:text-[18px] font-[family-name:var(--font-inter)]">
            Your support is crucial to building the Brampton we all want to
            <br className="hidden lg:block" /> see. Whether you can volunteer your time, make a donation, or
            <br className="hidden lg:block" /> simply spread the word to your friends and neighbors, every
            <br className="hidden lg:block" /> contribution helps. Together, we can create a safer, stronger, and
            <br className="hidden lg:block" /> more connected community.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10 md:ml-14 md:justify-start md:gap-5">
            <button className="flex h-12 items-center justify-center rounded-full bg-[#d8312b] px-10 text-[15px] font-bold text-white transition-all hover:bg-[#b02822] hover:shadow-lg active:scale-95 font-[family-name:var(--font-inter)]">
              Volunteer
            </button>
            <button className="flex h-12 items-center justify-center rounded-full bg-[#d8312b] px-10 text-[15px] font-bold text-white transition-all hover:bg-[#b02822] hover:shadow-lg active:scale-95 font-[family-name:var(--font-inter)]">
              Donate Now
            </button>
          </div>
        </div>

        <div className="relative mx-auto max-w-[320px] overflow-hidden rounded-[20px] md:-left-12 md:-ml-20 md:mx-0 md:max-w-none">
          <Image
            src="/assets/homepage/be-a-part-of-change/man on horse.png"
            alt="Rod Power on horse"
            width={320}
            height={240}
            className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
