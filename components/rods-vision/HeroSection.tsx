import Image from "next/image";

export default function ClearVisionHeroSection() {
  return (
    <section className="w-full bg-[#0B2D4A] px-4 pt-5 pb-8 md:px-8 md:pt-4 md:pb-8">
      <div className="mx-auto w-full max-w-[1460px]">
        <div className="md:hidden">
          <h1 className="text-center text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-white font-[family-name:var(--font-inter)]">
            A Clear Vision for
            <br />
            Brampton&apos;s Future
          </h1>

          <div className="mt-4 text-left">
            <p className="max-w-[620px] text-[14px] leading-[1.6] text-white/90 font-[family-name:var(--font-inter)]">
              My Vision For Brampton Is One Of A Safe, Prosperous, And Inclusive Community Where
              Every Resident Has The Opportunity To Thrive. This Isn&apos;t Just A Set Of Promises;
              It&apos;s A Plan Of Action Built On Years Of Listening To You, Understanding Your
              Concerns, And Working To Find Real Solutions. Here&apos;s How We&apos;ll Continue To Move
              Brampton Forward, Together.
            </p>
          </div>

          <div className="mt-4 overflow-hidden rounded-[16px]">
            <Image
              src="/assets/A clear vision/hero section/hero section image.png"
              alt="Rod Power holding jersey"
              width={1780}
              height={702}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
        </div>

        <div className="hidden items-start gap-5 pb-4 md:grid md:gap-8 md:grid-cols-[1.35fr_1fr] md:pb-6">
          <h1 className="text-center text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-white md:text-left md:text-[60px] lg:text-[64px] font-[family-name:var(--font-inter)]">
            A Clear Vision for
            <br />
            Brampton&apos;s Future
          </h1>

          <div className="text-left md:border-l md:border-white/25 md:pl-8">
            <p className="max-w-[620px] text-[14px] leading-[1.6] text-white/90 md:text-[15px] md:leading-[1.65] font-[family-name:var(--font-inter)]">
              My Vision For Brampton Is One Of A Safe, Prosperous, And Inclusive
              <br className="hidden md:block" />
              Community Where Every Resident Has The Opportunity To Thrive. This Isn&apos;t
              <br className="hidden md:block" />
              Just A Set Of Promises; It&apos;s A Plan Of Action Built On Years Of Listening To
              <br className="hidden md:block" />
              You, Understanding Your Concerns, And Working To Find Real Solutions.
              <br className="hidden md:block" />
              Here&apos;s How We&apos;ll Continue To Move Brampton Forward, Together.
            </p>
          </div>
        </div>

        <div className="mt-2 hidden overflow-hidden rounded-[16px] max-h-[320px] md:mt-3 md:block md:max-h-[420px]">
          <Image
            src="/assets/A clear vision/hero section/hero section image.png"
            alt="Rod Power holding jersey"
            width={1780}
            height={702}
            className="h-full w-full object-cover"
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
