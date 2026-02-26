import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-[940px] w-full overflow-visible px-4 pt-3 pb-40 md:min-h-[700px] md:overflow-hidden md:pb-32 xl:min-h-[850px] xl:px-0">
      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Headline Section - Spec-matched Border & Spacing */}
        <div
          className="relative border-b pt-6 pb-4 xl:pb-6 xl:pt-8"
          style={{ borderBottomWidth: "1.33px", borderBottomColor: "rgba(255, 255, 255, 0.2)" }}
        >
          <h1 className="mx-auto max-w-[1240px] text-center text-[42px] leading-[1.08] font-bold tracking-[-0.04em] text-white md:text-[76px] xl:text-[76px] font-[family-name:var(--font-inter)]">
            Not just for the community, but in <br /> the community doing the work.
          </h1>
        </div>

        <div className="relative mt-8 flex flex-col md:mt-12">
          {/* Portrait Image (Rod) - Positioned so hair tip crosses the border above */}
          <div className="pointer-events-none order-1 relative z-30 mx-auto -mt-3 mb-1 w-[260px] md:absolute md:left-1/2 md:-top-[64px] md:order-none md:mt-0 md:mb-0 md:w-[500px] md:-translate-x-1/2 xl:w-[740px]">
            <Image
              src="/assets/homepage/hero-section/man-in-hero-section.png"
              alt="Rod Power"
              width={1000}
              height={900}
              className="w-full object-contain"
              priority
            />
          </div>

          {/* Main Content Layout - 3 Columns */}
          <div className="order-2 grid grid-cols-1 gap-6 md:order-none md:gap-10 xl:grid-cols-[1fr_450px_1fr]">

            {/* Left Content */}
            <div className="z-40 flex flex-col items-center justify-start pt-4 text-center md:items-start md:pt-12 md:text-left xl:items-start xl:translate-x-[60px]">
              <span className="text-4xl text-white font-[family-name:var(--font-marck-script)] xl:text-[52px]">Rod Power</span>
              <p className="mt-6 max-w-[480px] text-[16px] font-medium leading-relaxed text-white/90 font-[family-name:var(--font-inter)]">
                Together, We Can Build Safer Streets, Support Local <br className="hidden md:block" /> Businesses, And Create A City That Works For Everyone.
              </p>
              <div className="mt-10 flex w-full flex-col items-center gap-3 md:w-auto md:flex-row md:flex-wrap md:items-start md:justify-start md:gap-4">
                <Link
                  href="/get-involved"
                  className="rounded-full bg-[#d8312b] px-7 py-3 text-[13px] font-bold text-white transition-all hover:scale-105 active:scale-95 md:px-10 md:py-4 md:text-[14px] font-[family-name:var(--font-inter)]"
                >
                  Join the Movement
                </Link>
                <Link
                  href="/about-us"
                  className="rounded-full border-2 border-white/40 px-6 py-3 text-[13px] font-bold text-white transition-all hover:bg-white/10 md:px-8 md:py-4 md:text-[14px] font-[family-name:var(--font-inter)]"
                >
                  Learn more About Rod
                </Link>
              </div>
            </div>

            {/* Empty Spacer */}
            <div className="hidden h-[400px] xl:block" />

            {/* Right Content */}
            <div className="absolute top-[50px] right-[-35px] z-40 flex w-[185px] flex-col items-start justify-start text-left md:static md:w-auto md:items-start md:pt-[120px] md:text-left xl:items-start xl:-translate-x-[60px]">
              <h3 className="hidden text-2xl tracking-[-0.04em] text-white md:block md:text-3xl xl:text-[24px] font-bold uppercase font-[family-name:var(--font-inter)]">
                ROD POWER
              </h3>

              <div className="mt-0 flex items-start gap-1.5 md:mt-6 md:justify-start md:gap-4">
                {/* Red Arrow Accent */}
                <div className="pt-0.5 md:block xl:-translate-x-11 xl:-translate-y-11">
                  <Image
                    src="/assets/homepage/hero-section/red-swirly-thing.png"
                    alt="Accent"
                    width={100}
                    height={60}
                    className="w-[34px] translate-x-1 md:translate-x-0 md:w-[100px] xl:w-[130px] opacity-90"
                  />
                </div>

                {/* Tags Section - Forced 3+2 Layout */}
                <div className="flex w-full flex-col items-start gap-1.5 md:items-start">
                  <div className="flex justify-start gap-1 md:justify-start">
                    {["LEADERSHIP.", "COMMUNITY.", "PROGRESS."].map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border border-white/20 bg-transparent px-2 py-1 text-[7px] font-medium tracking-normal text-white md:px-5 md:py-2 md:text-[10px] font-[family-name:var(--font-inter)] whitespace-nowrap ${
                          tag === "PROGRESS." ? "hidden md:inline-flex" : ""
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-start gap-1 md:justify-start">
                    {["YOUR CITY.", "YOUR FUTURE."].map((tag) => (
                      <span key={tag} className="rounded-full border border-white/20 bg-transparent px-2 py-1 text-[7px] font-medium tracking-normal text-white md:px-5 md:py-2 md:text-[10px] font-[family-name:var(--font-inter)] whitespace-nowrap">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links - Bottom Right */}
          <div className="absolute right-0 bottom-[-60px] z-30 hidden items-center gap-8 text-[15px] font-medium tracking-normal text-white xl:flex font-[family-name:var(--font-inter)]">
            <div className="mr-4 h-[1px] w-[200px] bg-white/20" />
            <a href="https://www.facebook.com/rodpowerbrampton" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">FACEBOOK</a>
            <a href="https://www.instagram.com/rodpowerbrampton" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">INSTAGRAM</a>
            <a href="https://twitter.com/RodPower7_8" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">TWITTER</a>
          </div>
        </div>
      </div>
    </section>
  );
}
