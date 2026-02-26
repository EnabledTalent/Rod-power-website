import Image from "next/image";

export default function ALeaderWhoListensSection() {
  return (
    <section className="w-full bg-white px-4 pt-12 pb-8 md:px-6 md:pt-20 md:pb-10">
      <div className="mx-auto w-full max-w-[1380px] rounded-[10px] bg-[#0d3456] px-4 py-10 md:px-8 md:py-14">
        <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="pt-2 text-white">
            <div className="mb-6 flex items-center justify-center gap-2 overflow-visible md:-ml-12 md:mb-8 md:justify-start md:gap-4">
              <Image
                src="/assets/homepage/a-leader-who-listens/left red arrow.png"
                alt="Left red arrow"
                width={120}
                height={36}
                className="hidden h-auto w-[46px] shrink-0 md:block md:w-[90px]"
              />
              <h2 className="whitespace-nowrap text-[20px] font-semibold leading-[1.1] tracking-tight text-white md:text-[46px] md:whitespace-nowrap font-[family-name:var(--font-inter)]">
                A Leader Who Listens
              </h2>
              <Image
                src="/assets/homepage/a-leader-who-listens/right red arrow.png"
                alt="Right red arrow"
                width={280}
                height={64}
                className="hidden h-auto w-[90px] shrink-0 md:block md:w-[280px]"
              />
            </div>

            <div className="pl-0 md:pl-[58px]">
              <div className="mt-4 max-w-[600px] space-y-5 text-[14px] leading-relaxed text-white/90 md:mt-8 md:space-y-6 md:text-[18px] font-[family-name:var(--font-inter)]">
                <p>
                  I&apos;ve called Brampton home for over 20 years. I&apos;ve watched our city
                  grow, and I&apos;ve seen firsthand both the incredible opportunities and the
                  real challenges facing our community.
                </p>
                <p>
                  As a father, small business owner, and community volunteer, I
                  understand what matters most to Brampton families: safe streets,
                  good jobs, quality services, and a city that works for everyone.
                </p>
                <p>
                  I&apos;m running for council because I believe we can do better. Together,
                  we can build a Brampton that we&apos;re all proud to call home.
                </p>
              </div>

              <p className="mt-5 text-center text-3xl text-white md:text-left md:text-4xl font-[family-name:var(--font-marck-script)]">Rod Power</p>
            </div>
          </div>

          <div className="pt-2 lg:pt-0 lg:-ml-48">
            <div className="mx-auto ml-0 max-w-[330px] overflow-hidden rounded-[18px] md:max-w-[480px]">
              <Image
                src="/assets/homepage/a-leader-who-listens/A leader who listens.png"
                alt="Rod Power in community"
                width={480}
                height={334}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
