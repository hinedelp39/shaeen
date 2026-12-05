"use client"

import React, { useEffect, useMemo, useState } from "react"
import {
  ArrowLeftRight,
  BadgeCheck,
  Gift,
  ListFilter,
  MoreHorizontal,
  SmilePlus,
  SquarePen,
  UserPlus,
} from "lucide-react"
import WalletFooter from "@/components/wallet-footer"

const TABS = ["Trending", "Following", "Leaderboard", "Live"]

interface SocialPost {
  id: string
  author: string
  verified?: boolean
  avatar: string
  avatarBg: string
  timeAgo: string
  pnl30d: string
  textLines: string[]
  reactions: number
  pairTag: string
  following?: boolean
  trade: {
    symbol: string
    badgeText: string
    badgeBg: string
    iconBg: string
    iconText: string
    iconColor: string
    price: string
    pnl: string
    pnlPct: string
    isPositive: boolean
    entry: string
    holdTime: string
    margin: string
  }
}

const INITIAL_POSTS: SocialPost[] = [
  {
    id: "1",
    author: "BonkShinySamurai",
    avatar: "🦊",
    avatarBg: "#F9D8D6",
    timeAgo: "4m ago",
    pnl30d: "$320.24 P&L (30d)",
    textLines: ["🚀🚀🚀🚀🚀"],
    reactions: 0,
    pairTag: "ALGO-USDC",
    following: true,
    trade: {
      symbol: "ALGO",
      badgeText: "5x Long",
      badgeBg: "#E9EFEA",
      iconBg: "#141416",
      iconText: "Λ",
      iconColor: "#FFFFFF",
      price: "$0.10544",
      pnl: "+$41.15",
      pnlPct: "+19.74%",
      isPositive: true,
      entry: "$0.10143",
      holdTime: "3h",
      margin: "$208.42",
    },
  },
  {
    id: "2",
    author: "enesonchain",
    verified: true,
    avatar: "🕶️",
    avatarBg: "#C7F938",
    timeAgo: "12m ago",
    pnl30d: "$0.00 P&L (30d)",
    textLines: [
      "well we are up $600 in the past 3 hours so its W",
      "wont close this one I believe it will go higher, thinking of closing around $68",
    ],
    reactions: 14,
    pairTag: "HYPE-USDC",
    following: true,
    trade: {
      symbol: "HYPE",
      badgeText: "3x Long",
      badgeBg: "#E9EFEA",
      iconBg: "#E6FAF5",
      iconText: "∞",
      iconColor: "#0F766E",
      price: "$65.159",
      pnl: "+$598.91",
      pnlPct: "+36.81%",
      isPositive: true,
      entry: "$57.820",
      holdTime: "3h",
      margin: "$1,626.80",
    },
  },
  {
    id: "3",
    author: "risingcapitals",
    verified: true,
    avatar: "🧑🏻‍🎨",
    avatarBg: "#E9DDFB",
    timeAgo: "19m ago",
    pnl30d: "$145,210.40 P&L (30d)",
    textLines: [
      "Clean reclaim above local range high on BTC. Scaling into strength with tight invalidation.",
    ],
    reactions: 42,
    pairTag: "BTC-USDC",
    following: false,
    trade: {
      symbol: "BTC",
      badgeText: "10x Long",
      badgeBg: "#E9EFEA",
      iconBg: "#F7931A",
      iconText: "₿",
      iconColor: "#FFFFFF",
      price: "$54,131.04",
      pnl: "+$4,820.50",
      pnlPct: "+28.40%",
      isPositive: true,
      entry: "$52,630.00",
      holdTime: "6h",
      margin: "$1,697.35",
    },
  },
  {
    id: "4",
    author: "jammin100x",
    avatar: "🧍🏻",
    avatarBg: "#F4F4F6",
    timeAgo: "34m ago",
    pnl30d: "$109,840.15 P&L (30d)",
    textLines: [
      "ZEC momentum is waking up again. Watching the 4h close closely before adding more.",
    ],
    reactions: 19,
    pairTag: "ZEC-USDC",
    following: true,
    trade: {
      symbol: "ZEC",
      badgeText: "4x Long",
      badgeBg: "#E9EFEA",
      iconBg: "#EAB308",
      iconText: "Z",
      iconColor: "#FFFFFF",
      price: "$38.420",
      pnl: "+$1,142.80",
      pnlPct: "+14.22%",
      isPositive: true,
      entry: "$37.100",
      holdTime: "5h",
      margin: "$2,009.10",
    },
  },
  {
    id: "5",
    author: "sol_sniper_eth",
    verified: true,
    avatar: "⚡",
    avatarBg: "#DBEAFE",
    timeAgo: "47m ago",
    pnl30d: "$28,450.00 P&L (30d)",
    textLines: [
      "SOL perp funding cooled off, took a starter position here. Targetting $72+.",
    ],
    reactions: 31,
    pairTag: "SOL-USDC",
    following: false,
    trade: {
      symbol: "SOL",
      badgeText: "5x Long",
      badgeBg: "#E9EFEA",
      iconBg: "#141416",
      iconText: "S",
      iconColor: "#00FFA3",
      price: "$67.550",
      pnl: "+$742.10",
      pnlPct: "+16.90%",
      isPositive: true,
      entry: "$65.340",
      holdTime: "4h",
      margin: "$878.20",
    },
  },
  {
    id: "6",
    author: "macro_whale",
    avatar: "🐋",
    avatarBg: "#E0F2FE",
    timeAgo: "1h ago",
    pnl30d: "$64,190.75 P&L (30d)",
    textLines: [
      "Hedging spot exposure with a small ETH short into resistance. Stay disciplined.",
    ],
    reactions: 9,
    pairTag: "ETH-USDC",
    following: false,
    trade: {
      symbol: "ETH",
      badgeText: "3x Short",
      badgeBg: "#F5E8EA",
      iconBg: "#627EEA",
      iconText: "Ξ",
      iconColor: "#FFFFFF",
      price: "$1,601.58",
      pnl: "+$312.40",
      pnlPct: "+8.15%",
      isPositive: true,
      entry: "$1,646.30",
      holdTime: "2h",
      margin: "$1,277.70",
    },
  },
]

interface WalletSocialProps {
  onSelectHome: () => void
  onSelectExplore: () => void
  onSelectMoney: () => void
  onAction: () => void
}

export default function WalletSocial({
  onSelectHome,
  onSelectExplore,
  onSelectMoney,
  onAction,
}: WalletSocialProps) {
  const [activeTab, setActiveTab] = useState("Trending")
  const [selectedPair, setSelectedPair] = useState<string | null>(null)
  const [algoPrice, setAlgoPrice] = useState(0.10544)

  useEffect(() => {
    let active = true
    const fetchAlgo = async () => {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=algorand&vs_currencies=usd",
          { cache: "no-store" }
        )
        if (!res.ok) return
        const data = await res.json()
        if (active && typeof data?.algorand?.usd === "number") {
          setAlgoPrice(data.algorand.usd)
        }
      } catch {
        // Fallback to default price
      }
    }
    fetchAlgo()
    return () => {
      active = false
    }
  }, [])

  const pairs = [
    { id: "BTC-USDC", label: "BTC-USDC", bg: "#F7931A", icon: "₿" },
    { id: "ZEC-USDC", label: "ZEC-USDC", bg: "#EAB308", icon: "Z" },
    { id: "ALGO-USDC", label: "ALGO-USDC", bg: "#141416", icon: "Λ" },
    { id: "SOL-USDC", label: "SOL-USDC", bg: "#141416", icon: "S" },
    { id: "HYPE-USDC", label: "HYPE-USDC", bg: "#0F766E", icon: "∞" },
  ]

  const visiblePosts = useMemo(() => {
    let list = INITIAL_POSTS
    if (activeTab === "Following") {
      list = list.filter((p) => p.following)
    } else if (activeTab === "Leaderboard") {
      list = [...list].sort((a, b) => b.reactions - a.reactions)
    }
    if (selectedPair) {
      list = list.filter((p) => p.pairTag === selectedPair)
    }
    return list
  }, [activeTab, selectedPair])

  return (
    <main
      className="h-dvh w-full bg-[#FEFEFE] flex flex-col items-center overflow-hidden select-none"
      style={{
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div className="w-full max-w-[430px] h-dvh overflow-y-auto no-scrollbar bg-[#FEFEFE] px-4 pb-28">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 bg-[#FEFEFE]/95 backdrop-blur-sm pt-3 pb-3 flex items-center justify-between">
          <button
            type="button"
            onClick={onAction}
            aria-label="Find traders"
            className="w-10 h-10 rounded-full bg-white border border-[#EFEFF1] shadow-[0_2px_10px_rgba(0,0,0,0.06)] flex items-center justify-center text-[#141416] hover:opacity-75 cursor-pointer"
          >
            <UserPlus className="w-[18px] h-[18px]" strokeWidth={1.8} />
          </button>

          <div className="h-10 rounded-full bg-white border border-[#EFEFF1] shadow-[0_2px_10px_rgba(0,0,0,0.06)] px-3.5 flex items-center gap-4">
            <button
              type="button"
              onClick={onAction}
              aria-label="Rewards"
              className="text-[#141416] hover:opacity-70 cursor-pointer"
            >
              <Gift className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={onAction}
              aria-label="New post"
              className="text-[#141416] hover:opacity-70 cursor-pointer"
            >
              <SquarePen className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Feed Tabs */}
        <div className="mt-1 flex items-center gap-6 border-b border-[#EFEFF1] pb-2.5">
          {TABS.map((tab) => {
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative text-[15px] pb-1 transition-colors cursor-pointer ${
                  isActive
                    ? "font-semibold text-[#141416]"
                    : "font-normal text-[#666666] hover:text-[#141416]"
                }`}
              >
                {tab}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[11px] h-[2px] bg-[#141416] rounded-full" />
                )}
              </button>
            )
          })}
        </div>

        {/* Pair Filter Chips */}
        <div className="mt-3.5 flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {pairs.map((p) => {
              const active = selectedPair === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() =>
                    setSelectedPair((prev) => (prev === p.id ? null : p.id))
                  }
                  className={`h-[34px] shrink-0 rounded-full pl-1.5 pr-3 flex items-center gap-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#141416] text-white"
                      : "bg-[#F5F5F7] text-[#141416] hover:bg-[#EAEAEF]"
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                    style={{ backgroundColor: p.bg }}
                  >
                    {p.icon}
                  </span>
                  <span>{p.label}</span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setSelectedPair(null)}
            aria-label="Reset pair filter"
            className="w-[34px] h-[34px] rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#141416] shrink-0 cursor-pointer"
          >
            <ListFilter className="w-4 h-4" />
          </button>
        </div>

        {/* Feed Posts */}
        <div className="mt-4 divide-y divide-[#EFEFF1]">
          {visiblePosts.map((post, idx) => {
            const displayPrice =
              post.trade.symbol === "ALGO"
                ? `$${algoPrice.toFixed(5)}`
                : post.trade.price
            const isShort = post.trade.badgeText.includes("Short")

            return (
              <article
                key={post.id}
                className={idx === 0 ? "pb-5" : "pt-5 pb-5"}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[18px] shrink-0"
                      style={{ backgroundColor: post.avatarBg }}
                    >
                      {post.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="text-[14px] font-semibold text-[#141416]">
                          {post.author}
                        </span>
                        {post.verified && (
                          <BadgeCheck className="w-4 h-4 text-[#3B82F6] fill-[#3B82F6] stroke-white" />
                        )}
                        <span className="text-[13px] text-[#777777] ml-0.5">
                          {post.timeAgo}
                        </span>
                      </div>
                      <div className="text-[12px] text-[#666666]">
                        {post.pnl30d}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onAction}
                    className="text-[#777777] p-1 cursor-pointer"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                <div className="pl-[46px] mt-2">
                  {post.textLines.map((line, lineIdx) => (
                    <p
                      key={lineIdx}
                      className={`${lineIdx > 0 ? "mt-2.5" : ""} ${
                        line.startsWith("🚀")
                          ? "text-[16px] tracking-wider"
                          : "text-[14px] leading-[1.45] text-[#141416]"
                      }`}
                    >
                      {line}
                    </p>
                  ))}

                  <button
                    type="button"
                    onClick={onAction}
                    className="mt-1 text-[13px] text-[#666666] hover:text-[#141416] cursor-pointer"
                  >
                    See translation
                  </button>

                  {/* Trade Card */}
                  <div className="mt-3 rounded-[16px] border border-[#EFEFF1] bg-white p-3.5 shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold"
                          style={{
                            backgroundColor: post.trade.iconBg,
                            color: post.trade.iconColor,
                          }}
                        >
                          {post.trade.iconText}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[14px] font-bold text-[#141416]">
                              {post.trade.symbol}
                            </span>
                            <span
                              className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${
                                isShort
                                  ? "bg-[#F5E8EA] text-[#B94A48]"
                                  : "bg-[#E9EFEA] text-[#3E6B48]"
                              }`}
                            >
                              {post.trade.badgeText}
                            </span>
                          </div>
                          <div className="text-[12px] text-[#666666]">
                            {displayPrice}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-[14px] font-semibold text-[#3E6B48]">
                          {post.trade.pnl}
                        </div>
                        <div className="text-[12px] text-[#3E6B48]">
                          {post.trade.pnlPct}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 space-y-1.5 text-[13px]">
                      <div className="flex justify-between">
                        <span className="text-[#666666]">Entry</span>
                        <span className="font-semibold text-[#141416]">
                          {post.trade.entry}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#666666]">Hold time</span>
                        <span className="font-semibold text-[#141416]">
                          {post.trade.holdTime}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#666666]">Margin</span>
                        <span className="font-semibold text-[#141416]">
                          {post.trade.margin}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onAction}
                      className="mt-3.5 w-full h-[38px] rounded-full bg-[#F4F4F6] hover:bg-[#EAEAEF] flex items-center justify-center gap-1.5 text-[14px] font-semibold text-[#141416] transition-colors cursor-pointer"
                    >
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span>Copy trade</span>
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[#666666]">
                    <button
                      type="button"
                      onClick={onAction}
                      aria-label="React"
                      className="hover:text-[#141416] cursor-pointer"
                    >
                      <SmilePlus
                        className="w-[18px] h-[18px]"
                        strokeWidth={1.7}
                      />
                    </button>
                    <div className="flex items-center gap-1 text-[13px]">
                      <ArrowLeftRight className="w-3.5 h-3.5" />
                      <span>{post.reactions}</span>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <WalletFooter
        activeTab="social"
        onSelectHome={onSelectHome}
        onSelectExplore={onSelectExplore}
        onSelectMoney={onSelectMoney}
        onSelectSocial={() => {}}
        onAction={onAction}
      />
    </main>
  )
}
