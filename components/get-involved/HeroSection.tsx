import Image from "next/image";

export default function GetInvolvedHeroSection() {
  return (
    <section className="w-full bg-[#0B2D4A] px-4 pt-5 pb-8 md:px-8 md:pt-4 md:pb-8">
      <div className="mx-auto w-full max-w-[1460px]">
        <div className="grid items-start gap-5 pb-4 md:gap-8 md:grid-cols-[1.35fr_1fr] md:pb-6">
          <h1 className="text-center text-[38px] font-bold leading-[1.06] tracking-[-0.03em] text-white md:text-left md:text-[60px] lg:text-[64px] font-[family-name:var(--font-inter)]">
            Join the Movement.
            <br />
            Make a Difference.
          </h1>

          <div className="text-left md:border-l md:border-white/25 md:pl-8">
            <p className="max-w-[800px] text-[14px] leading-[1.6] text-white/90 md:text-[15px] md:leading-[1.65] font-[family-name:var(--font-inter)]">
              Our Campaign Is Powered By People Like You Who Are Passionate About{" "}
              <br className="hidden md:block" />
              Our Community And Committed To Building A Better Future. Whether You{" "}
              <br className="hidden md:block" />
              Have A Few Hours A Week Or Can Help Out On Election Day, Your{" "}
              <br className="hidden md:block" />
              Contribution Is Invaluable. Volunteers Are The Heart Of This Campaign,{" "}
              <br className="hidden md:block" />
              And We Couldn&apos;t Do It Without You.
            </p>
          </div>
        </div>

        <div className="mt-3 overflow-hidden rounded-[16px] md:mt-3 md:max-h-[420px]">
          <Image
            src="/assets/Join the movement/hero section/hero section image.png"
            alt="Rod Power at Claireville Ranch"
            width={1780}
            height={702}
            className="h-auto w-full object-contain md:h-full md:object-cover"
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
