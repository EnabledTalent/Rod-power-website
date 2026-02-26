import Image from "next/image";

const commitments = [
  {
    title: "Small Business Support",
    subtitle: "Economic Growth Initiative",
  },
  {
    title: "Youth Leadership Programs",
    subtitle: "Community Development",
  },
  {
    title: "Infrastructure Advocacy",
    subtitle: "Stronger Neighborhoods",
  },
];

export default function JourneyOfServiceSection() {
  return (
    <section className="w-full bg-white px-5 pt-12 pb-36 md:px-8 md:pt-48 md:pb-44">
      <div className="mx-auto grid w-full max-w-[1320px] items-start gap-12 lg:grid-cols-[580px_1fr] lg:gap-20">
        <h2 className="order-0 text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-[#122f4a] md:hidden font-[family-name:var(--font-inter)]">
          A Journey of <span className="text-[#d8312b]">Service</span>
        </h2>

        <div className="relative order-1 lg:order-1">
          <div className="overflow-hidden rounded-[20px]">
            <Image
              src="/assets/About/journey of service/rod power on podium.png"
              alt="Rod Power on podium"
              width={580}
              height={660}
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="absolute right-[-40px] bottom-[-60px] hidden w-[300px] rounded-[20px] bg-white p-8 shadow-[0_25px_60px_rgba(0,0,0,0.08)] md:block">
            <h3 className="text-[17px] font-bold leading-none text-[#123657] font-[family-name:var(--font-inter)]">
              Commitment in Action
            </h3>

            <div className="mt-8 space-y-6">
              {commitments.map((item) => (
                <div key={item.title} className="flex items-center gap-4">
                  <Image
                    src="/assets/About/journey of service/icons.svg"
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0"
                  />
                  <div>
                    <p className="text-[14px] font-bold leading-none text-[#123657] font-[family-name:var(--font-inter)]">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-[11px] font-medium leading-none text-[#8e9aaf] font-[family-name:var(--font-inter)]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="order-2 pt-4 lg:order-2">
          <h2 className="hidden text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-[#122f4a] md:block md:text-[54px] font-[family-name:var(--font-inter)]">
            A Journey of <span className="text-[#d8312b]">Service</span>
          </h2>

          <div className="mt-0 space-y-6 text-[16px] leading-[1.65] text-[#71849a] md:mt-8 md:text-[18px] font-[family-name:var(--font-inter)]">
            <p>
              Growing up in Bramalea, I learned the value of hard work,
              <br className="hidden md:block" /> community, and giving back. From my early days on the
              <br className="hidden md:block" /> sports field to my transition into public service, my journey
              <br className="hidden md:block" /> has always been guided by a commitment to making a
              <br className="hidden md:block" /> difference.
            </p>
            <p>
              Throughout my career, I&apos;ve worked alongside dedicated
              <br className="hidden md:block" /> community members, business owners, and families who
              <br className="hidden md:block" /> inspire me every day. Their stories, challenges, and dreams
              <br className="hidden md:block" /> fuel my passion for creating positive change in our city.
            </p>
            <p>
              Now, from Bramalea to City Hall, I bring that same
              <br className="hidden md:block" /> dedication to serving every resident. Whether it&apos;s fighting
              <br className="hidden md:block" /> for better infrastructure, supporting local businesses, or
              <br className="hidden md:block" /> ensuring every voice is heard, I&apos;m committed to building a
              <br className="hidden md:block" /> Brampton we can all be proud of.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
