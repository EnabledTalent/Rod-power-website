import Image from "next/image";

const stats = [
  { value: "35+", label: "YEARS IN BRAMPTON" },
  { value: "20+", label: "COMMUNITY PROJECTS LED" },
  { value: "1000+", label: "RESIDENTS IMPACTED" },
];

export default function JoinOurMovementSection() {
  return (
    <section className="relative z-40 w-full pb-0">
      <div className="grid w-full overflow-visible md:grid-cols-[2fr_1.5fr]">
        <div className="-mt-[78px] grid items-center gap-4 bg-white px-4 pt-4 pb-10 sm:grid-cols-[250px_1fr] md:-mt-[148px] md:gap-5 md:px-6 md:pb-16">
          <h2 className="whitespace-nowrap text-center text-[28px] font-bold leading-none tracking-tight text-[#d8312b] md:hidden font-[family-name:var(--font-inter)]">
            Join The Movement
          </h2>

          <div className="relative mt-2 h-[220px] w-full max-w-[300px] justify-self-center overflow-hidden rounded-[22px] sm:mt-6 sm:h-[250px] sm:w-[250px] sm:justify-self-start">
            <Image
              src="/assets/homepage/join-our-movement/join-the-movement-image.png"
              alt="Community volunteers"
              fill
              className="object-cover"
            />
          </div>

          <div className="mt-4 text-center sm:mt-6 md:text-left">
            <h2 className="hidden whitespace-nowrap text-[28px] font-bold leading-none tracking-tight text-[#d8312b] md:block md:text-[52px] font-[family-name:var(--font-inter)]">Join The Movement</h2>
            <p className="mt-3 max-w-[470px] text-[16px] font-medium leading-7 text-[#29465d] md:mt-4 md:text-[18px] font-[family-name:var(--font-inter)]">
              Enter Your Email To Volunteer And Help Make A
              <br />
              Difference In Brampton.
            </p>

            <div className="mx-auto mt-6 w-full max-w-[340px] md:mx-0 md:mt-8">
              <label htmlFor="email" className="block text-[12px] font-bold text-[#29465d] md:text-left font-[family-name:var(--font-inter)]">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="example@gmail.com"
                className="mt-1 block h-9 w-full rounded-full border border-[#d3dae0] bg-transparent px-4 text-xs text-[#29465d] outline-none placeholder:text-[#9aabb8] focus:border-[#d8312b] transition-all font-[family-name:var(--font-inter)]"
              />
              <div className="mt-5 flex w-full justify-center md:justify-start">
                <button className="rounded-full border border-[#29465d] px-6 py-1.5 text-[12px] font-bold text-[#29465d] transition-all hover:bg-[#29465d] hover:text-white font-[family-name:var(--font-inter)]">
                  Volunteer Now
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="-mt-1 relative bg-[#d8312b] px-4 pt-8 pb-10 md:-mt-[76px] md:px-6 md:pt-6 md:pb-16">
          <div className="flex items-center justify-center px-2 md:absolute md:inset-0 md:px-6">
            <div className="grid w-full grid-cols-3 gap-3 text-center text-white">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center justify-center text-center">
                  <p className="text-[38px] font-semibold leading-none tracking-tighter md:text-[50px] xl:text-[60px] font-[family-name:var(--font-inter)]">{stat.value}</p>
                  <p className="mt-2 text-[9px] font-semibold tracking-wide uppercase text-white/90 md:text-[10px] font-[family-name:var(--font-inter)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
