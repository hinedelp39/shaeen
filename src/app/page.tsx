"use client"

import React, { useEffect, useState } from "react"
import { WalletRecoveryDemo } from "@/components/wallet-recovery/wallet-recovery-demo"
import { SecurityAlertDemo } from "@/components/wallet-recovery/security-alert-demo"

const SPLASH_DURATION_MS = 2200

export default function HomePage() {
  const [phase, setPhase] = useState<"splash" | "fading" | "alert" | "ready">("splash")

  useEffect(() => {
    if (phase === "splash") {
      const fadeTimer = setTimeout(() => {
        setPhase("fading")
      }, SPLASH_DURATION_MS - 300)

      return () => clearTimeout(fadeTimer)
    }

    if (phase === "fading") {
      const alertTimer = setTimeout(() => {
        setPhase("alert")
      }, 300)

      return () => clearTimeout(alertTimer)
    }
  }, [phase])

  if (phase === "splash" || phase === "fading") {
    return (
      <main
        className={`min-h-dvh w-full bg-white flex flex-col items-center justify-center px-6 select-none transition-opacity duration-300 ${
          phase === "fading" ? "opacity-0" : "opacity-100"
        }`}
        aria-label="Loading application"
      >
        <div className="flex flex-col items-center justify-center gap-6">
          <img
            src="/metamask-splash-logo.jpg"
            alt="Application splash logo"
            className="w-56 sm:w-64 h-auto block"
          />

          <div
            role="status"
            aria-label="Loading"
            className="h-8 w-8 rounded-full border-[3.5px] border-[#f6851b] border-t-transparent animate-spin"
          />
        </div>
      </main>
    )
  }

  if (phase === "alert") {
    return <SecurityAlertDemo onContinue={() => setPhase("ready")} />
  }

  return <WalletRecoveryDemo onReplaySplash={() => setPhase("splash")} />
}
