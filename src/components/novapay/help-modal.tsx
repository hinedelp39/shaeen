"use client"

import React, { useEffect } from "react"
import { ShieldCheck, X } from "lucide-react"

interface HelpModalProps {
  isOpen: boolean
  onClose: () => void
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="novapay-help-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0F1F17]/45 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:items-center"
      onClick={onClose}
    >
      <div
        className="max-h-[calc(100dvh-2rem)] w-full max-w-[360px] overflow-y-auto rounded-[24px] border border-[#E2E8E4] bg-[#FBFDFB] p-5 text-[#1A2420] min-[375px]:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F6EE] text-[#0F8A4D]">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <h2
              id="novapay-help-title"
              className="text-[17px] font-medium tracking-[-0.015em] text-[#15201B]"
            >
              NovaPay Login Help
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close help dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#64706A] transition-colors hover:bg-[#ECF1EE] hover:text-[#1A2420]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-[13.5px] font-light leading-relaxed text-[#526059]">
          <p>
            This is a <strong className="font-medium text-[#1A2420]">NovaPay</strong>{" "}
            mobile banking interface prototype. All authentication is simulated locally
            with mock data only.
          </p>
          <p>
            No credentials are collected, stored, or transmitted. Enter any mock
            username (3+ characters) and password (6+ characters) to preview the
            sign-in flow.
          </p>
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={onClose}
            className="novapay-login-bg w-full rounded-[12px] px-4 py-2.5 text-[14px] font-medium text-white transition-[filter] hover:brightness-95 active:brightness-90"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
