"use client";

import { useState } from "react";

export default function InvestInBramptonsFutureSection() {
  const [amount, setAmount] = useState<"25" | "50" | "100" | "custom">("25");
  const [customAmount, setCustomAmount] = useState("");

  const showCustomAmountInput = amount === "custom";

  return (
    <section className="w-full bg-white px-4 pt-14 pb-14 md:px-8 md:pt-28 md:pb-28">
      <div className="mx-auto w-full max-w-[1460px]">
        <div className="mx-auto max-w-[980px] text-center">
          <h2 className="text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-[#113a5c] md:text-[52px] font-[family-name:var(--font-inter)]">
            Invest in <span className="text-[#d8312b]">Brampton&apos;s Future</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[860px] text-center text-[15px] leading-[1.6] text-[#6f8196] md:mt-5 md:text-[17px] md:leading-[1.65] font-[family-name:var(--font-inter)]">
            Every dollar you contribute helps us reach more voters, share our positive vision for{" "}
            <br className="hidden md:block" />
            Brampton, and build the campaign infrastructure we need to win. Your donation, no{" "}
            <br className="hidden md:block" />
            matter the size, makes a real difference. From yard signs to digital ads to community{" "}
            <br className="hidden md:block" />
            events, your support powers every aspect of this campaign.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-[860px] rounded-[18px] border border-[#d9dfe6] bg-[#f7f8f9] px-4 py-6 md:mt-12 md:px-12 md:py-12">
          <h3 className="text-[18px] font-semibold text-[#303438] font-[family-name:var(--font-inter)]">
            Choose a donation amount
          </h3>

          <div className="mt-7 space-y-5">
            <label className="flex items-center gap-4 text-[18px] font-semibold leading-none text-[#303438] font-[family-name:var(--font-inter)]">
              <input
                type="radio"
                name="amount"
                checked={amount === "25"}
                onChange={() => setAmount("25")}
                className="h-5 w-5 accent-[#d8312b]"
              />
              $25
            </label>
            <label className="flex items-center gap-4 text-[18px] font-semibold leading-none text-[#303438] font-[family-name:var(--font-inter)]">
              <input
                type="radio"
                name="amount"
                checked={amount === "50"}
                onChange={() => setAmount("50")}
                className="h-5 w-5 accent-[#d8312b]"
              />
              $50
            </label>
            <label className="flex items-center gap-4 text-[18px] font-semibold leading-none text-[#303438] font-[family-name:var(--font-inter)]">
              <input
                type="radio"
                name="amount"
                checked={amount === "100"}
                onChange={() => setAmount("100")}
                className="h-5 w-5 accent-[#d8312b]"
              />
              $100
            </label>
          </div>

          <button
            type="button"
            onClick={() => setAmount("custom")}
            className="mt-6 text-[16px] font-semibold text-[#113a5c] underline underline-offset-[4px] font-[family-name:var(--font-inter)]"
          >
            Enter a custom donation amount
          </button>

          {showCustomAmountInput ? (
            <div className="mt-4">
              <label className="sr-only" htmlFor="custom-donation-amount">
                Custom donation amount
              </label>
              <div className="flex h-12 w-full max-w-[360px] items-center rounded-full border border-[#d9dfe6] bg-white px-4">
                <span className="mr-2 text-[16px] font-medium text-[#303438]">$</span>
                <input
                  id="custom-donation-amount"
                  type="number"
                  min="1"
                  step="1"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full bg-transparent text-[16px] text-[#303438] outline-none placeholder:text-[#8a95a3]"
                />
              </div>
            </div>
          ) : null}

          <h3 className="mt-9 text-[18px] font-semibold text-[#303438] font-[family-name:var(--font-inter)]">
            Choose a donation frequency
          </h3>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <label className="flex h-12 items-center gap-3 rounded-full border border-[#ead4d4] bg-[#f2eced] px-4 text-[16px] font-medium text-[#555] font-[family-name:var(--font-inter)]">
              <input
                type="radio"
                name="frequency"
                defaultChecked
                className="h-4 w-4 accent-[#d8312b]"
              />
              Monthly
            </label>
            <label className="flex h-12 items-center gap-3 rounded-full border border-[#ebecee] bg-[#f1f1f1] px-4 text-[16px] font-medium text-[#7a7a7a] font-[family-name:var(--font-inter)]">
              <input type="radio" name="frequency" className="h-4 w-4 accent-[#d8312b]" />
              One time
            </label>
          </div>

          <div className="mt-10 space-y-4">
            <button className="h-12 w-full rounded-full border border-[#2a5968] bg-white text-[16px] font-medium text-[#113a5c] font-[family-name:var(--font-inter)]">
              Cancel
            </button>
            <button className="h-12 w-full rounded-full bg-[#cf2528] text-[16px] font-medium text-white font-[family-name:var(--font-inter)]">
              Go to checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
