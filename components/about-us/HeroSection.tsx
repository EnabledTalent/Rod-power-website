import Image from "next/image";

export default function AboutUsHeroSection() {
  return (
    <section className="w-full bg-[#0B2D4A] px-4 pt-5 pb-8 md:px-8 md:pt-4 md:pb-8">
      <div className="mx-auto w-full max-w-[1460px]">
        <div className="grid items-start gap-5 pb-1 md:gap-8 md:grid-cols-[1.35fr_1fr]">
          <h1 className="text-center text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-white md:text-left md:text-[60px] lg:text-[64px] font-[family-name:var(--font-inter)]">
            Rooted in Brampton.
            <br />
            Focused on Our Future.
          </h1>

          <div className="text-left md:border-l md:border-white/25 md:pl-8 md:text-left">
            <p className="max-w-[700px] text-[14px] leading-[1.6] text-white/90 md:text-[16px] font-[family-name:var(--font-inter)]">
              Building A Stronger, More Inclusive Community Through
              <br className="hidden md:block" />
              Dedication, Transparency, And Service To Every Resident.
            </p>

            <div className="mt-4 overflow-hidden rounded-[16px] md:hidden">
              <Image
                src="/assets/About/hero section/hero section image.png"
                alt="Rod Power speaking to community"
                width={1780}
                height={702}
                className="h-auto w-full object-contain"
                priority
              />
            </div>

            <div className="mt-4 flex justify-center gap-3 md:justify-start">
              <button className="rounded-full bg-[#d8312b] px-7 py-2.5 text-[13px] font-semibold text-white font-[family-name:var(--font-inter)]">
                Learn more
              </button>
              <button className="rounded-full border border-white/60 px-7 py-2.5 text-[13px] font-semibold text-white font-[family-name:var(--font-inter)]">
                Join me
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 hidden overflow-hidden rounded-[16px] max-h-[280px] md:block md:mt-3 md:max-h-[438px]">
          <Image
            src="/assets/About/hero section/hero section image.png"
            alt="Rod Power speaking to community"
            width={1780}
            height={702}
            className="h-full w-full object-cover object-center"
            priority
          />
        </div>

        {/* Social Links - Bottom Right */}
        <div className="absolute right-0 bottom-[-40px] z-30 hidden items-center gap-8 text-[15px] font-medium tracking-normal text-white xl:flex font-[family-name:var(--font-inter)]">
          <div className="mr-4 h-[1px] w-[200px] bg-white/20" />
          <a href="#" className="hover:text-white transition-colors">FACEBOOK</a>
          <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
          <a href="#" className="hover:text-white transition-colors">TWITTER</a>
        </div>
      </div>
    </section>
  );
}
