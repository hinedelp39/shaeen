"use client"

import React from "react"
import { CircleDollarSign, Home, Plus, TrendingUp, Users } from "lucide-react"

interface WalletFooterProps {
  activeTab: "home" | "explore" | "social"
  onSelectHome: () => void
  onSelectExplore: () => void
  onSelectMoney: () => void
  onSelectSocial: () => void
  onAction: () => void
}

export default function WalletFooter({
  activeTab,
  onSelectHome,
  onSelectExplore,
  onSelectMoney,
  onSelectSocial,
  onAction,
}: WalletFooterProps) {
  return (
    <div className="pointer-events-none fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-30 w-full max-w-[430px] px-3 flex items-center gap-2">
      {/* Main Navigation Pill */}
      <nav
        aria-label="Bottom Navigation"
        className="pointer-events-auto flex-1 min-w-0 h-[56px] sm:h-[60px] rounded-full bg-white/85 backdrop-blur-xl border border-[#E6E6E8] shadow-[0_6px_24px_rgba(0,0,0,0.08)] px-1.5 flex items-center justify-between"
      >
        <button
          type="button"
          onClick={onSelectHome}
          className={`flex-1 h-[48px] rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeTab === "home"
              ? "bg-[#E6E6E8] text-[#141416]"
              : "text-[#141416] hover:bg-[#F4F4F6]"
          }`}
        >
          <Home className="w-[19px] h-[19px]" strokeWidth={1.9} />
          <span className="text-[11px] font-medium leading-none">Home</span>
        </button>

        <button
          type="button"
          onClick={onSelectExplore}
          className={`flex-1 h-[48px] rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeTab === "explore"
              ? "bg-[#E6E6E8] text-[#141416]"
              : "text-[#141416] hover:bg-[#F4F4F6]"
          }`}
        >
          <TrendingUp className="w-[19px] h-[19px]" strokeWidth={1.9} />
          <span className="text-[11px] font-medium leading-none">Explore</span>
        </button>

        <button
          type="button"
          onClick={onSelectMoney}
          className="flex-1 h-[48px] rounded-full flex flex-col items-center justify-center gap-0.5 text-[#141416] hover:bg-[#F4F4F6] transition-colors cursor-pointer"
        >
          <CircleDollarSign className="w-[19px] h-[19px]" strokeWidth={1.9} />
          <span className="text-[11px] font-medium leading-none">Money</span>
        </button>

        <button
          type="button"
          onClick={onSelectSocial}
          className={`flex-1 h-[48px] rounded-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeTab === "social"
              ? "bg-[#E6E6E8] text-[#141416]"
              : "text-[#141416] hover:bg-[#F4F4F6]"
          }`}
        >
          <Users className="w-[19px] h-[19px]" strokeWidth={1.9} />
          <span className="text-[11px] font-medium leading-none">Social</span>
        </button>
      </nav>

      {/* Right Action (+) Button */}
      <button
        type="button"
        onClick={onAction}
        aria-label="Quick Actions"
        className="pointer-events-auto w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-full bg-white/85 backdrop-blur-xl border border-[#E6E6E8] shadow-[0_6px_24px_rgba(0,0,0,0.08)] flex items-center justify-center text-[#141416] hover:bg-[#F4F4F6] active:scale-95 transition-all shrink-0 cursor-pointer"
      >
        <Plus className="w-6 h-6" strokeWidth={1.8} />
      </button>
    </div>
  )
}
