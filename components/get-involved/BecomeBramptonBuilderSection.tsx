export default function BecomeBramptonBuilderSection() {
  return (
    <section className="w-full bg-white px-4 pt-16 pb-12 md:px-8 md:pt-36 md:pb-20">
      <div className="mx-auto w-full max-w-[1460px]">
        <div className="mx-auto max-w-[980px] text-center">
          <h2 className="text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-[#113a5c] md:text-[52px] font-[family-name:var(--font-inter)]">
            Become a <span className="text-[#d8312b]">Brampton Builder</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[640px] text-[15px] leading-[1.5] text-[#6f8196] md:mt-4 md:text-[17px] font-[family-name:var(--font-inter)]">
            From local businesses to community events, Rod is proud to stand with the people who make Brampton home.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-[1120px] rounded-[14px] border border-[#e4e7eb] bg-white p-4 md:mt-12 md:p-8">
          <form className="space-y-4 md:space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[15px] font-semibold text-[#111827] font-[family-name:var(--font-inter)]">
                  First Name
                </span>
                <input
                  type="text"
                  className="h-12 w-full rounded-full border border-[#eceef1] bg-[#f1f1f2] px-5 text-[16px] text-[#111827] outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[15px] font-semibold text-[#111827] font-[family-name:var(--font-inter)]">
                  Last Name
                </span>
                <input
                  type="text"
                  className="h-12 w-full rounded-full border border-[#eceef1] bg-[#f1f1f2] px-5 text-[16px] text-[#111827] outline-none"
                />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[15px] font-semibold text-[#111827] font-[family-name:var(--font-inter)]">
                  Email
                </span>
                <input
                  type="email"
                  className="h-12 w-full rounded-full border border-[#eceef1] bg-[#f1f1f2] px-5 text-[16px] text-[#111827] outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[15px] font-semibold text-[#111827] font-[family-name:var(--font-inter)]">
                  Phone Number
                </span>
                <input
                  type="tel"
                  className="h-12 w-full rounded-full border border-[#eceef1] bg-[#f1f1f2] px-5 text-[16px] text-[#111827] outline-none"
                />
              </label>
            </div>

            <fieldset>
              <legend className="mb-3 text-[15px] font-semibold text-[#111827] font-[family-name:var(--font-inter)]">
                How can i help?
              </legend>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                <label className="inline-flex items-center gap-2 text-[14px] text-[#111827] font-[family-name:var(--font-inter)]">
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded border-[#111827] accent-black"
                  />
                  Door-knocking
                </label>
                <label className="inline-flex items-center gap-2 text-[14px] text-[#111827] font-[family-name:var(--font-inter)]">
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded border-[#111827] accent-black"
                  />
                  Event support
                </label>
                <label className="inline-flex items-center gap-2 text-[14px] text-[#111827] font-[family-name:var(--font-inter)]">
                  <input
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded border-[#111827] accent-black"
                  />
                  Host a lawn sign
                </label>
                <label className="inline-flex items-center gap-2 text-[14px] text-[#111827] font-[family-name:var(--font-inter)]">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-3.5 w-3.5 rounded border-[#111827] accent-black"
                  />
                  Social media
                </label>
                <label className="inline-flex items-center gap-2 text-[14px] text-[#111827] font-[family-name:var(--font-inter)]">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-3.5 w-3.5 rounded border-[#111827] accent-black"
                  />
                  Other
                </label>
              </div>
            </fieldset>

            <label className="block">
              <span className="mb-2 block text-[15px] font-semibold text-[#111827] font-[family-name:var(--font-inter)]">
                Please specify
              </span>
              <textarea className="h-28 w-full resize-none rounded-[10px] border border-[#eceef1] bg-[#f1f1f2] px-4 py-3 text-[16px] text-[#111827] outline-none" />
            </label>

            <button
              type="submit"
              className="h-12 w-full rounded-full bg-[#0b2d4a] text-[16px] font-medium text-white font-[family-name:var(--font-inter)]"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
