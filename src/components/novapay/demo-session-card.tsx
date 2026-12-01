"use client"

import React from "react"
import { CheckCircle2, LogOut, User } from "lucide-react"
import { TRANSLATIONS } from "./translations"
import type { DemoSession, Language } from "./types"

interface DemoSessionCardProps {
  language: Language
  session: DemoSession
  onSignOut: () => void
}

export function DemoSessionCard({
  language,
  session,
  onSignOut,
}: DemoSessionCardProps) {
  const t = TRANSLATIONS[language].session

  return (
    <div className="mt-8 w-full shrink-0 space-y-5">
      <div className="rounded-[18px] border border-[#CBEBD9] bg-[#EEF8F2] p-5 text-center">
        <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#109653] text-white">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.8} />
        </div>
        <h2 className="text-[19px] font-medium tracking-[-0.015em] text-[#15201B]">
          {t.title}
        </h2>
        <p className="mt-1.5 text-[13.5px] font-light leading-relaxed text-[#4C5C54]">
          {t.description}
        </p>
      </div>

      <div className="divide-y divide-[#E7ECE9] rounded-[16px] bg-white shadow-[0_1px_2px_rgba(16,32,24,0.025)]">
        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-normal text-[#606C66]">
            <User className="h-4 w-4 text-[#4D7A62]" strokeWidth={1.75} />
            {t.username}
          </span>
          <span className="truncate text-[14px] font-medium text-[#1A2420]">
            {session.username}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
          <span className="text-[13.5px] font-normal text-[#606C66]">
            {t.sessionTime}
          </span>
          <span className="text-[13.5px] font-normal text-[#1A2420]">
            {session.signedInAt}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onSignOut}
        className="novapay-login-bg inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[14px] px-5 text-[15.5px] font-medium text-white transition-[filter] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39b64b]/50 active:brightness-90"
      >
        <LogOut className="h-[18px] w-[18px]" strokeWidth={1.8} />
        {t.backToLogin}
      </button>
    </div>
  )
}
