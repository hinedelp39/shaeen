"use client"

import React, { useEffect, useRef } from "react"
import { ArrowLeft, KeyRound, Loader2 } from "lucide-react"
import { FormField } from "./form-field"
import { TRANSLATIONS } from "./translations"
import type { Language } from "./types"

interface OtpScreenProps {
  language: Language
  otp: string
  error?: string
  isLoading?: boolean
  onOtpChange: (value: string) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onBack: () => void
}

export function OtpScreen({
  language,
  otp,
  error,
  isLoading = false,
  onOtpChange,
  onSubmit,
  onBack,
}: OtpScreenProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const t = TRANSLATIONS[language].otp

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Allow unlimited digits only (no maxLength)
    const digitsOnly = event.target.value.replace(/\D/g, "")
    onOtpChange(digitsOnly)
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mt-4 flex w-full min-w-0 shrink-0 flex-col min-[375px]:mt-5"
    >
      <div className="space-y-4">
        <FormField
          ref={inputRef}
          id="novapay-otp"
          name="otp"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          label={t.codeLabel}
          placeholder={t.codePlaceholder}
          autoComplete="one-time-code"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          disabled={isLoading}
          value={otp}
          onChange={handleChange}
          error={error}
          icon={<KeyRound className="h-[19px] w-[19px]" strokeWidth={1.75} />}
          className="tracking-[0.12em]"
        />
      </div>

      <div className="mt-6 space-y-2.5 min-[375px]:mt-7 min-[375px]:space-y-3">
        <button
          type="submit"
          disabled={isLoading}
          className="novapay-login-bg inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[14px] px-5 text-[15.5px] font-medium tracking-[-0.005em] text-white transition-[filter] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39b64b]/50 active:brightness-90 disabled:cursor-not-allowed disabled:opacity-80 min-[375px]:h-[54px]"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2.2} />
              {t.verifying}
            </>
          ) : (
            t.verify
          )}
        </button>

        <button
          type="button"
          disabled={isLoading}
          onClick={onBack}
          className="inline-flex h-[44px] w-full items-center justify-center gap-1.5 rounded-[12px] text-[14px] font-medium text-[#5B6660] transition-colors hover:text-[#17231E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39b64b]/40 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
          {t.backToLogin}
        </button>
      </div>
    </form>
  )
}
