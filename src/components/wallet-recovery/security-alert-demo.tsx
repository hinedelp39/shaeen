"use client"

import React, { useState } from "react"
import { ChevronDown } from "lucide-react"
import {
  LANGUAGE_OPTIONS,
  SECURITY_ALERT_COPY,
  type LanguageCode,
} from "./types"

interface SecurityAlertDemoProps {
  onContinue?: () => void
  language?: LanguageCode
  onLanguageChange?: (lang: LanguageCode) => void
}

export function SecurityAlertDemo({
  onContinue,
  language: controlledLang,
  onLanguageChange,
}: SecurityAlertDemoProps) {
  const [internalLang, setInternalLang] = useState<LanguageCode>("mk")
  const [clicked, setClicked] = useState(false)

  const language = controlledLang ?? internalLang
  const setLanguage = (next: LanguageCode) => {
    setInternalLang(next)
    onLanguageChange?.(next)
  }

  const copy = SECURITY_ALERT_COPY[language]

  const handleContinue = () => {
    if (onContinue) {
      onContinue()
      return
    }
    setClicked(true)
  }

  return (
    <div className="min-h-dvh w-full bg-white font-['Inter',system-ui,-apple-system,BlinkMacSystemFont,sans-serif] text-[#141619] flex flex-col">
      {/* Top-left splash logo + Language selector */}
      <header className="w-full px-4 pt-3 pb-2 sm:px-6 flex items-center justify-between">
        <div className="inline-flex items-center">
          <img
            src="/trust-wallet-logo.png"
            alt="Trust Wallet logo"
            className="h-6 sm:h-7 w-auto block"
          />
        </div>

        <div className="relative">
          <select
            aria-label="Select language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            className="h-9 appearance-none rounded-xl border border-[#D1D5DB] bg-white pl-3 pr-8 text-xs sm:text-sm font-medium text-[#141619] outline-none focus:border-[#3B5AFB] cursor-pointer"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7280]"
            aria-hidden="true"
          />
        </div>
      </header>

      {/* Horizontally centered card */}
      <main className="flex-1 flex flex-col items-center justify-start pt-4 pb-10 sm:pt-6">
        <section
          aria-label={copy.heading}
          className="w-[95%] max-w-[650px] min-h-[420px] sm:min-h-[465px] rounded-[34px] border border-[#E5E7EB] bg-white px-6 py-10 sm:px-12 sm:py-12 flex flex-col items-center justify-center text-center"
        >
          {/* Splash screen logo */}
          <img
            src="/trust-wallet-logo.png"
            alt="Trust Wallet"
            className="w-[260px] sm:w-[320px] h-auto block"
          />

          {/* Heading */}
          <h1 className="mt-6 text-[32px] sm:text-[40px] font-bold leading-[1.15] tracking-[-0.02em] text-[#141619]">
            {copy.heading}
          </h1>

          {/* Description */}
          <p className="mt-3.5 max-w-[520px] text-[16px] sm:text-[20px] font-normal leading-[1.45] text-[#2D3138]">
            {copy.description}
          </p>

          {/* Prominent blue rounded CTA button */}
          <button
            type="button"
            onClick={handleContinue}
            className="mt-8 w-full max-w-[460px] h-[54px] sm:h-[64px] rounded-full bg-[#3B5AFB] text-[17px] sm:text-[19px] font-medium text-white transition-colors hover:bg-[#2F4CEB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5AFB] focus-visible:ring-offset-2 cursor-pointer"
          >
            {copy.continueButton}
          </button>
        </section>
      </main>
    </div>
  )
}
