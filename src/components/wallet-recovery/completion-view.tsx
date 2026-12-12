import React from "react"
import { Check } from "lucide-react"
import type { WordCount } from "./types"

interface CompletionViewProps {
  wordCount: WordCount
  heading: string
  description: string
  notice: string
  startOverLabel: string
  onStartOver: () => void
}

export function CompletionView({
  heading,
  description,
  startOverLabel,
  onStartOver,
}: CompletionViewProps) {
  return (
    <div className="py-2 text-center font-['Inter',system-ui,-apple-system,BlinkMacSystemFont,sans-serif]">
      <img
        src="/trust-wallet-logo.png"
        alt="Trust Wallet"
        className="mx-auto w-[220px] sm:w-[270px] h-auto block"
      />

      <div
        className="mx-auto mt-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#0A8A0A] text-white"
        aria-hidden="true"
      >
        <Check className="h-7 w-7 stroke-[3]" />
      </div>

      <h1 className="mt-4 text-[28px] sm:text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#141619]">
        {heading}
      </h1>

      <p className="mx-auto mt-3 max-w-[440px] text-[15px] sm:text-[17px] font-normal leading-[1.45] text-[#2D3138]">
        {description}
      </p>

      <div className="mt-7">
        <button
          type="button"
          onClick={onStartOver}
          className="h-[52px] sm:h-[58px] w-full max-w-[420px] rounded-full bg-[#3B5AFB] text-[16px] sm:text-[18px] font-medium text-white transition-colors hover:bg-[#2F4CEB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5AFB] focus-visible:ring-offset-2 cursor-pointer"
        >
          {startOverLabel}
        </button>
      </div>
    </div>
  )
}
