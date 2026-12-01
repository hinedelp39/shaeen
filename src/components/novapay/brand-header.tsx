"use client"

import React, { useEffect, useRef, useState } from "react"
import { Check, CircleHelp } from "lucide-react"
import { LANGUAGE_OPTIONS, TRANSLATIONS } from "./translations"
import type { Language } from "./types"

interface BrandHeaderProps {
  language: Language
  onLanguageChange: (language: Language) => void
}

export function BrandHeader({
  language,
  onLanguageChange,
}: BrandHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuContainerRef = useRef<HTMLDivElement>(null)
  const t = TRANSLATIONS[language].header

  useEffect(() => {
    if (!isMenuOpen) return

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handlePointerDown)
    document.addEventListener("touchstart", handlePointerDown)
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
      document.removeEventListener("touchstart", handlePointerDown)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isMenuOpen])

  const handleSelectLanguage = (nextLanguage: Language) => {
    onLanguageChange(nextLanguage)
    setIsMenuOpen(false)
  }

  return (
    <header className="novapay-login-bg relative h-[108px] w-full shrink-0 min-[375px]:h-[124px] sm:h-[132px]">
      {/* Subtle geometric shapes — distinct layered arcs & angled facets */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 390 160"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Top-left large translucent ring */}
          <circle
            cx="52"
            cy="18"
            r="92"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.11"
            strokeWidth="28"
          />
          {/* Upper-center diagonal facet */}
          <polygon
            points="155,-12 315,-12 248,165 110,165"
            fill="#FFFFFF"
            fillOpacity="0.065"
          />
          {/* Right layered quarter-circle */}
          <circle
            cx="358"
            cy="118"
            r="86"
            fill="#065F35"
            fillOpacity="0.18"
          />
          {/* Crisp geometric inner arc */}
          <circle
            cx="330"
            cy="20"
            r="54"
            fill="none"
            stroke="#A7F3D0"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          {/* Subtle bottom-left diamond accent */}
          <rect
            x="18"
            y="78"
            width="36"
            height="36"
            rx="8"
            transform="rotate(24 36 96)"
            fill="#FFFFFF"
            fillOpacity="0.07"
          />
        </svg>
      </div>

      {/* Top utility bar with circular question mark icon & language menu */}
      <div className="relative z-20 flex items-center justify-end px-4 pt-[max(0.75rem,env(safe-area-inset-top))] min-[375px]:px-5 sm:pt-5">
        <div ref={menuContainerRef} className="relative">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={t.languageButtonLabel}
            aria-haspopup="menu"
            aria-expanded={isMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/95 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 active:bg-white/20"
          >
            <CircleHelp className="h-[26px] w-[26px]" strokeWidth={1.75} />
          </button>

          {isMenuOpen ? (
            <div
              role="menu"
              aria-label={t.languageMenuLabel}
              className="absolute right-0 top-full z-30 mt-2 min-w-[196px] overflow-hidden rounded-[16px] border border-[#E2E8E4] bg-white p-1.5 shadow-[0_12px_32px_rgba(16,32,24,0.16)]"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const isSelected = option.code === language
                return (
                  <button
                    key={option.code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectLanguage(option.code)}
                    className={`flex w-full items-center justify-between gap-3 rounded-[11px] px-3.5 py-2.5 text-left text-[14.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39b64b]/50 ${
                      isSelected
                        ? "bg-[#EEF8F2] font-medium text-[#0F8A4D]"
                        : "font-normal text-[#17231E] hover:bg-[#F3F6F4]"
                    }`}
                  >
                    <span>{option.label}</span>
                    {isSelected ? (
                      <Check
                        className="h-4 w-4 shrink-0 text-[#0F8A4D]"
                        strokeWidth={2.25}
                      />
                    ) : null}
                  </button>
                )
              })}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}
