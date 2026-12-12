import React from "react"
import { ChevronDown } from "lucide-react"
import { LANGUAGE_OPTIONS, type LanguageCode } from "./types"

interface RecoveryHeaderProps {
  language: LanguageCode
  onLanguageChange: (language: LanguageCode) => void
  languageLabel: string
}

export function RecoveryHeader({
  language,
  onLanguageChange,
  languageLabel,
}: RecoveryHeaderProps) {
  return (
    <header className="w-full bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center">
          <img
            src="/trust-wallet-logo.png"
            alt="Trust Wallet logo"
            className="h-6 sm:h-7 w-auto block"
          />
        </div>

        <div className="relative">
          <label htmlFor="recovery-language-select" className="sr-only">
            {languageLabel}
          </label>
          <select
            id="recovery-language-select"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
            aria-label={languageLabel}
            className="h-11 min-w-[175px] sm:min-w-[190px] appearance-none rounded-xl border border-[#D1D5DB] bg-white pl-4 pr-10 text-sm font-normal text-[#141619] transition-colors hover:border-[#6B7280]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5AFB] focus-visible:border-[#3B5AFB] cursor-pointer"
          >
            {LANGUAGE_OPTIONS.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
            aria-hidden="true"
          />
        </div>
      </div>
    </header>
  )
}
