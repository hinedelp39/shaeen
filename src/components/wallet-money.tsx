"use client"

import React, { useEffect, useState } from "react"

interface WalletMoneyProps {
  onContinue: () => void
}

const SLIDES = [
  {
    src: "/images/money-1.jpg",
    alt: "Earn automatically",
    title: "Earn automatically",
    subtitle:
      "Move stablecoins with no exchange fees. Funds start earning right away.",
  },
  {
    src: "/images/money-2.jpg",
    alt: "Spend anywhere",
    title: "Spend anywhere",
    subtitle: "Use your crypto globally, anywhere Mastercard is accepted.",
  },
  {
    src: "/images/money-3.jpg",
    alt: "Trade and earn in one place",
    title: "Trade and earn in one place",
    subtitle:
      "Use your Money balance to trade across MetaMask while still earning yield.",
  },
  {
    src: "/images/money-4.jpg",
    alt: "MetaMask Money",
    title: "",
    subtitle: "",
  },
]

const SLIDE_DURATION_MS = 4000

export default function WalletMoney({ onContinue }: WalletMoneyProps) {
  const [slide, setSlide] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setProgress(0)
    const start = Date.now()

    const interval = setInterval(() => {
      const elapsed = Date.now() - start
      const pct = Math.min(100, (elapsed / SLIDE_DURATION_MS) * 100)
      setProgress(pct)

      if (elapsed >= SLIDE_DURATION_MS) {
        setSlide((prev) => (prev + 1 < SLIDES.length ? prev + 1 : 0))
      }
    }, 50)

    return () => clearInterval(interval)
  }, [slide])

  const goPrev = () => {
    setSlide((prev) => (prev > 0 ? prev - 1 : SLIDES.length - 1))
  }

  const goNext = () => {
    setSlide((prev) => (prev + 1 < SLIDES.length ? prev + 1 : 0))
  }

  const current = SLIDES[slide]

  return (
    <main
      className="h-dvh w-full flex flex-col items-center overflow-hidden select-none"
      style={{
        background:
          "linear-gradient(180deg, #16075A 0%, #1F1787 55%, #2937B6 100%)",
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div
        className="relative w-full max-w-[430px] h-dvh flex flex-col overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #16075A 0%, #1F1787 55%, #2937B6 100%)",
        }}
      >
        {/* User Provided Slide Image */}
        <div className="relative flex-1 min-h-0 w-full overflow-hidden">
          <img
            src={current.src}
            alt={current.alt}
            className="w-full h-[108%] object-cover object-top"
          />

          {/* Solid Top Header Covering Baked-in Progress Bar, X Button & Baked-in Text */}
          <div
            className="pointer-events-none absolute top-0 inset-x-0 px-4 pt-3"
            style={{
              height: current.title ? "27%" : "11%",
              background:
                "linear-gradient(180deg, #16075A 0%, #180962 88%, rgba(24,9,98,0) 100%)",
            }}
          >
            {/* Clean 4-Segment Progress Bar */}
            <div className="grid grid-cols-4 gap-1.5">
              {SLIDES.map((_, idx) => {
                const widthPct =
                  idx < slide ? 100 : idx === slide ? progress : 0
                return (
                  <div
                    key={idx}
                    className="h-[3px] rounded-full bg-white/30 overflow-hidden"
                  >
                    <div
                      className="h-full bg-white rounded-full transition-[width] duration-75 ease-linear"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                )
              })}
            </div>

            {/* Crisp HD Title & Subtitle */}
            {current.title && (
              <div className="mt-7 px-2 text-center">
                <h1 className="text-[24px] font-bold tracking-[-0.02em] text-white leading-tight">
                  {current.title}
                </h1>
                <p className="mt-2.5 text-[15px] leading-[1.4] text-white/90">
                  {current.subtitle}
                </p>
              </div>
            )}
          </div>

          {/* Smooth bottom fade */}
          <div className="pointer-events-none absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[#2937B6] to-transparent" />
        </div>

        {/* Tap Zones for Prev / Next Slide */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-0 top-10 bottom-24 w-1/3 z-10 cursor-pointer"
        />
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-0 top-10 bottom-24 w-1/3 z-10 cursor-pointer"
        />

        {/* Clean Continue Button at Bottom */}
        <div className="relative z-20 shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 bg-[#2937B6]">
          <button
            type="button"
            onClick={onContinue}
            className="w-full h-[52px] rounded-full bg-white hover:bg-white/90 active:bg-white/80 text-[16px] font-semibold text-[#141416] shadow-lg transition-colors cursor-pointer"
          >
            Continue
          </button>
        </div>
      </div>
    </main>
  )
}
