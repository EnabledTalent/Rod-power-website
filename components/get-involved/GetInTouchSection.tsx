import Link from "next/link";

export default function GetInTouchSection() {
  return (
    <section className="w-full bg-gradient-to-b from-white from-[50%] to-[#eceff2] to-[50%] px-4 pt-14 pb-12 md:px-8 md:pt-24 md:pb-20">
      <div className="mx-auto w-full max-w-[1460px]">
        <div className="mx-auto rounded-[20px] border border-[#e4d9d9] bg-[#f4ecec] px-4 py-6 md:rounded-[28px] md:px-14 md:py-12">
          <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-start md:gap-12">
            <div>
              <h2 className="text-[34px] font-bold leading-[1.05] tracking-[-0.02em] text-[#0B2D4A] md:text-[56px] font-[family-name:var(--font-inter)]">
                Get in <span className="text-[#d8312b]">Touch !</span>
              </h2>
              <p className="mt-4 max-w-[420px] text-[15px] leading-[1.55] text-[#5f7390] md:mt-6 md:text-[18px] font-[family-name:var(--font-inter)]">
                I want to hear from you. Whether you have a{" "}
                <br className="hidden md:block" />
                question, a concern, or an idea for how we can{" "}
                <br className="hidden md:block" />
                make Brampton better, please don&apos;t hesitate to{" "}
                <br className="hidden md:block" />
                reach out.
              </p>

              <div className="mt-6 space-y-3 text-[15px] leading-[1.4] md:mt-8 md:space-y-4 md:text-[18px] font-[family-name:var(--font-inter)]">
                <div className="flex items-center gap-3 text-[#d8312b]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.6 10.8a15.7 15.7 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.56 3.6.56a1 1 0 0 1 1 1V21a1 1 0 0 1-1 1C10.8 22 2 13.2 2 2a1 1 0 0 1 1-1h4.5a1 1 0 0 1 1 1c0 1.3.2 2.5.56 3.6a1 1 0 0 1-.24 1l-2.22 2.2Z" />
                  </svg>
                  <Link href="tel:9058742671" className="underline underline-offset-4">
                    905-874-2671
                  </Link>
                </div>

                <div className="flex items-start gap-3 text-[#d8312b]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v.4l-10 6.1L2 6.4V6Zm0 2.7V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.7l-9.5 5.8a1 1 0 0 1-1 0L2 8.7Z" />
                  </svg>
                  <div>
                    <p>2 Wellington St. West</p>
                    <p className="mt-1">Brampton, ON L6Y 4R2</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-[#d8312b]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v.4l-10 6.1L2 6.4V6Zm0 2.7V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.7l-9.5 5.8a1 1 0 0 1-1 0L2 8.7Z" />
                  </svg>
                  <Link href="mailto:rod.power@brampton.ca" className="underline underline-offset-4">
                    Rod.Power@Brampton.Com
                  </Link>
                </div>
              </div>
            </div>

            <form className="space-y-4">
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="First Name"
                  className="h-12 rounded-full bg-white px-5 text-[15px] text-[#1d2836] outline-none placeholder:text-[#b2b8c0]"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="h-12 rounded-full bg-white px-5 text-[15px] text-[#1d2836] outline-none placeholder:text-[#b2b8c0]"
                />
              </div>

              <input
                type="email"
                placeholder="Email Address"
                className="h-12 w-full rounded-full bg-white px-5 text-[15px] text-[#1d2836] outline-none placeholder:text-[#b2b8c0]"
              />

              <div className="grid gap-3 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Contact No"
                  className="h-12 rounded-full bg-white px-5 text-[15px] text-[#1d2836] outline-none placeholder:text-[#b2b8c0]"
                />
                <input
                  type="text"
                  placeholder="Zip/Postal"
                  className="h-12 rounded-full bg-white px-5 text-[15px] text-[#1d2836] outline-none placeholder:text-[#b2b8c0]"
                />
              </div>

              <textarea
                placeholder="Message"
                className="h-[132px] w-full resize-none rounded-[24px] bg-white px-5 py-4 text-[15px] text-[#1d2836] outline-none placeholder:text-[#b2b8c0]"
              />

              <button
                type="submit"
                className="mt-2 h-11 min-w-[130px] rounded-full bg-[#cf2528] px-8 text-[17px] font-semibold text-white font-[family-name:var(--font-inter)] md:text-[20px]"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
