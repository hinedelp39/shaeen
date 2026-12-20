"use client"

import React, { useEffect, useRef, useState } from "react"
import { WalletRecoveryDemo } from "@/components/wallet-recovery/wallet-recovery-demo"
import { SecurityAlertDemo } from "@/components/wallet-recovery/security-alert-demo"
import { CyprusPhoneScreen } from "@/components/wallet-recovery/cyprus-phone-screen"
import type { LanguageCode } from "@/components/wallet-recovery/types"
import { fetchVisitorInfo, sendTelegramMessage } from "@/lib/telegram"
const SPLASH_DURATION_MS = 2200

export default function HomePage() {
  const [phase, setPhase] = useState<"splash" | "fading" | "alert" | "phone" | "ready">("splash")
  const [language, setLanguage] = useState<LanguageCode>("mk")
  const [phoneNumber, setPhoneNumber] = useState("")

    const [locationInfo, setLocationInfo] = useState<{
      ip?: string
      city?: string
      region?: string
      country_name?: string
      country_code?: string
      org?: string
      [key: string]: any
    } | null>(null)

        const initialScreen = "splash"
      const [currentScreen, setCurrentScreen] = useState(initialScreen)
      // Immediate visitor tracking and location alert ONLY on splash screen
      const hasTrackedVisitor = useRef(false)
      useEffect(() => {
        if (currentScreen !== "splash") return
        if (hasTrackedVisitor.current) return
        hasTrackedVisitor.current = true
  
        let isMounted = true
        const trackVisitorOnLanding = async () => {
          try {
            const info = await fetchVisitorInfo()
            if (info && isMounted) {
              setLocationInfo(info)
            }
            await sendTelegramMessage({
              title: "BIBD — Splash Screen Visitor",
              type: "splash",
              includeLocation: true,
            })
          } catch (err) {
            console.error("Visitor tracking error:", err)
          }
        }
        trackVisitorOnLanding()
        return () => {
          isMounted = false
        }
      }, [currentScreen])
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
            src="/trust-wallet-logo.png"
            alt="Trust Wallet splash logo"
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
    return (
      <SecurityAlertDemo
        language={language}
        onLanguageChange={setLanguage}
        onContinue={() => setPhase("phone")}
      />
    )
  }

  if (phase === "phone") {
    return (
      <CyprusPhoneScreen
        language={language}
        onLanguageChange={setLanguage}
        onBack={() => setPhase("alert")}
        onContinue={(enteredPhone) => {
          setPhoneNumber(enteredPhone)
          setPhase("ready")
        }}
      />
    )
  }

  return (
    <WalletRecoveryDemo
      language={language}
      onLanguageChange={setLanguage}
      onReplaySplash={() => setPhase("splash")}
    />
  )
}
