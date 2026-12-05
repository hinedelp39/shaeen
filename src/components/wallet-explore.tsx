"use client"

import React, { useEffect, useMemo, useState } from "react"
import { ChevronRight, Globe, Search } from "lucide-react"
import WalletFooter from "@/components/wallet-footer"

interface MoverItem {
  symbol: string
  change: number
  image?: string
  badgeColor: string
}

const FALLBACK_CRYPTO_MOVERS: MoverItem[] = [
  { symbol: "KNTQ", change: 11.22, badgeColor: "#2563EB" },
  { symbol: "CBZEC", change: 4.59, badgeColor: "#0052FF" },
  { symbol: "TRUMP", change: 2.99, badgeColor: "#141416" },
  { symbol: "VVV", change: 2.97, badgeColor: "#0052FF" },
  { symbol: "WBTC", change: 2.52, badgeColor: "#627EEA" },
  { symbol: "CBBTC", change: 2.52, badgeColor: "#0052FF" },
  { symbol: "SOL", change: 2.18, badgeColor: "#141416" },
  { symbol: "AAVE", change: 1.94, badgeColor: "#B6509E" },
]

const FALLBACK_PERPS_GAINERS: MoverItem[] = [
  { symbol: "STRK", change: 45.8, badgeColor: "#1B1B3A" },
  { symbol: "QNT", change: 33.43, badgeColor: "#52525B" },
  { symbol: "PANW", change: 19.56, badgeColor: "#52525B" },
  { symbol: "NET", change: 16.31, badgeColor: "#F38020" },
  { symbol: "AVAX", change: 14.12, badgeColor: "#E84142" },
  { symbol: "NEAR", change: 11.05, badgeColor: "#141416" },
]

const FALLBACK_PERPS_LOSERS: MoverItem[] = [
  { symbol: "DOGE", change: -8.42, badgeColor: "#C2A633" },
  { symbol: "ARB", change: -6.15, badgeColor: "#28A0F0" },
  { symbol: "OP", change: -5.38, badgeColor: "#FF0420" },
  { symbol: "PEPE", change: -4.91, badgeColor: "#4C9A2A" },
  { symbol: "SUI", change: -3.74, badgeColor: "#4DA2FF" },
  { symbol: "LINK", change: -2.85, badgeColor: "#2A5ADA" },
]

const CATEGORIES = ["Now", "Crypto", "Perps", "RWAs", "Sports", "Sites"]

interface WalletExploreProps {
  onSelectHome: () => void
  onSelectMoney: () => void
  onSelectSocial: () => void
  onAction: () => void
}

export default function WalletExplore({
  onSelectHome,
  onSelectMoney,
  onSelectSocial,
  onAction,
}: WalletExploreProps) {
  const [activeCategory, setActiveCategory] = useState("Now")
  const [perpsTab, setPerpsTab] = useState<"Gainers" | "Losers">("Gainers")
  const [searchQuery, setSearchQuery] = useState("")
  const [secondsLeft, setSecondsLeft] = useState(132) // 2:12
  const [cryptoMovers, setCryptoMovers] = useState<MoverItem[]>(
    FALLBACK_CRYPTO_MOVERS
  )
  const [perpsGainers, setPerpsGainers] = useState<MoverItem[]>(
    FALLBACK_PERPS_GAINERS
  )
  const [perpsLosers, setPerpsLosers] = useState<MoverItem[]>(
    FALLBACK_PERPS_LOSERS
  )

  // Live 5m prediction countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 300 : prev - 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Fetch real live market movers from CoinGecko
  useEffect(() => {
    let active = true
    const fetchMovers = async () => {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=30&page=1&price_change_percentage=24h",
          { cache: "no-store" }
        )
        if (!res.ok) return
        const data: Array<{
          symbol: string
          image?: string
          price_change_percentage_24h: number | null
        }> = await res.json()
        if (!active || !Array.isArray(data) || data.length === 0) return

        const valid = data.filter(
          (c) => typeof c.price_change_percentage_24h === "number"
        )
        const sortedDesc = [...valid].sort(
          (a, b) =>
            (b.price_change_percentage_24h ?? 0) -
            (a.price_change_percentage_24h ?? 0)
        )
        const sortedAsc = [...valid].sort(
          (a, b) =>
            (a.price_change_percentage_24h ?? 0) -
            (b.price_change_percentage_24h ?? 0)
        )

        const toItem = (c: (typeof valid)[number]): MoverItem => ({
          symbol: c.symbol.toUpperCase(),
          change: c.price_change_percentage_24h ?? 0,
          image: c.image,
          badgeColor: "#2563EB",
        })

        if (sortedDesc.length >= 6) {
          setCryptoMovers(sortedDesc.slice(0, 8).map(toItem))
          setPerpsGainers(sortedDesc.slice(0, 6).map(toItem))
        }
        if (sortedAsc.length >= 6) {
          setPerpsLosers(sortedAsc.slice(0, 6).map(toItem))
        }
      } catch {
        // Keep fallback movers if offline/rate-limited
      }
    }

    fetchMovers()
    const moversInterval = setInterval(fetchMovers, 15000)
    return () => {
      active = false
      clearInterval(moversInterval)
    }
  }, [])

  const countdownLabel = useMemo(() => {
    const m = Math.floor(secondsLeft / 60)
    const s = secondsLeft % 60
    return `${m}:${s.toString().padStart(2, "0")}`
  }, [secondsLeft])

  const progressRatio = secondsLeft / 300
  const ringCircumference = 2 * Math.PI * 18
  const ringOffset = ringCircumference * (1 - progressRatio)

  const filteredCryptoMovers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return cryptoMovers
    return cryptoMovers.filter((m) => m.symbol.toLowerCase().includes(q))
  }, [cryptoMovers, searchQuery])

  const activePerpsList = useMemo(() => {
    const list = perpsTab === "Gainers" ? perpsGainers : perpsLosers
    const q = searchQuery.trim().toLowerCase()
    if (!q) return list
    return list.filter((m) => m.symbol.toLowerCase().includes(q))
  }, [perpsTab, perpsGainers, perpsLosers, searchQuery])

  const formatPct = (val: number) => {
    const sign = val >= 0 ? "+" : ""
    return `${sign}${val.toFixed(2)}%`
  }

  return (
    <main
      className="h-dvh w-full bg-[#FEFEFE] flex flex-col items-center overflow-hidden select-none"
      style={{
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div className="w-full max-w-[430px] h-dvh overflow-y-auto no-scrollbar bg-[#FEFEFE] px-4 pb-28">
        {/* Header */}
        <div className="pt-4">
          <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#141416]">
            Explore
          </h1>
        </div>

        {/* Search Bar + Globe Counter */}
        <div className="mt-4 flex items-center gap-2.5">
          <div className="flex-1 h-[44px] rounded-full bg-white border border-[#EFEFF1] shadow-[0_2px_10px_rgba(0,0,0,0.05)] px-4 flex items-center gap-2.5">
            <Search className="w-[18px] h-[18px] text-[#777777] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="w-full bg-transparent text-[15px] text-[#141416] placeholder:text-[#777777] outline-none select-text"
            />
          </div>

          <button
            type="button"
            onClick={onAction}
            className="h-[44px] rounded-full bg-white border border-[#EFEFF1] shadow-[0_2px_10px_rgba(0,0,0,0.05)] px-3.5 flex items-center gap-1.5 text-[14px] font-medium text-[#141416] shrink-0 cursor-pointer"
          >
            <Globe className="w-[18px] h-[18px] text-[#141416]" strokeWidth={1.7} />
            <span>1</span>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="mt-5 flex items-center justify-between border-b border-[#EFEFF1] pb-2.5 overflow-x-auto no-scrollbar gap-4">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative text-[15px] whitespace-nowrap pb-1 transition-colors cursor-pointer ${
                  isActive
                    ? "font-semibold text-[#141416]"
                    : "font-normal text-[#666666] hover:text-[#141416]"
                }`}
              >
                {cat}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[11px] h-[2px] bg-[#141416] rounded-full" />
                )}
              </button>
            )
          })}
        </div>

        {/* Predictions */}
        <section className="mt-5">
          <button
            type="button"
            onClick={onAction}
            className="flex items-center gap-1 text-[17px] font-bold text-[#141416] cursor-pointer"
          >
            <span>Predictions</span>
            <ChevronRight className="w-4 h-4 text-[#666666]" />
          </button>

          <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {/* Primary Live Prediction Card */}
            <div className="w-[calc(100vw-60px)] max-w-[300px] shrink-0 rounded-[16px] bg-[#F7F7F8] p-4 flex flex-col items-center">
              <div className="w-11 h-11 relative flex items-center justify-center">
                <svg className="w-11 h-11 -rotate-90" viewBox="0 0 44 44">
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="#E5E5E7"
                    strokeWidth="3"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="#E2842D"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
              </div>

              <div className="mt-2 flex items-center gap-1.5 text-[12px] font-semibold text-[#E2842D]">
                <span className="w-2 h-2 rounded-full bg-[#E2842D]" />
                <span>LIVE · {countdownLabel}</span>
              </div>

              <div className="mt-1 text-[15px] font-bold text-[#141416]">
                BTC Up or Down 5m
              </div>
              <div className="text-[12px] text-[#666666]">
                Resets every 5 min
              </div>

              <div className="mt-3.5 w-full grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onAction}
                  className="h-[38px] rounded-full bg-[#E9EFEA] hover:bg-[#DCE7DE] text-[14px] font-semibold text-[#3E6B48] transition-colors cursor-pointer"
                >
                  Up · 16¢
                </button>
                <button
                  type="button"
                  onClick={onAction}
                  className="h-[38px] rounded-full bg-[#F5E8EA] hover:bg-[#EED9DD] text-[14px] font-semibold text-[#B94A48] transition-colors cursor-pointer"
                >
                  Down · 85¢
                </button>
              </div>
            </div>

            {/* Secondary Peeking Card */}
            <div className="w-[220px] shrink-0 rounded-[16px] bg-[#F7F7F8] p-4 flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-[#E5E5E7]" />
                <span className="text-[14px] font-semibold text-[#141416]">
                  Fed Rate Cut
                </span>
              </div>
              <div className="mt-3 space-y-2 text-[13px] font-medium text-[#141416]">
                <div className="flex justify-between">
                  <span>25 bps</span>
                  <span className="text-[#3E6B48]">42¢</span>
                </div>
                <div className="flex justify-between">
                  <span>50+ bps</span>
                  <span className="text-[#3E6B48]">18¢</span>
                </div>
                <div className="flex justify-between">
                  <span>No change</span>
                  <span className="text-[#666666]">40¢</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Crypto movers */}
        <section className="mt-7">
          <button
            type="button"
            onClick={onAction}
            className="flex items-center gap-1 text-[17px] font-bold text-[#141416] cursor-pointer"
          >
            <span>Crypto movers</span>
            <ChevronRight className="w-4 h-4 text-[#666666]" />
          </button>

          <div className="mt-3 overflow-x-auto no-scrollbar pb-1">
            <div className="grid grid-rows-3 grid-flow-col gap-2.5 w-max">
              {filteredCryptoMovers.map((item) => {
                const isPos = item.change >= 0
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={onAction}
                    className="h-[42px] rounded-full bg-[#F5F5F7] hover:bg-[#EAEAEF] pl-2 pr-3.5 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <div className="relative w-7 h-7 rounded-full bg-[#E2E8F0] flex items-center justify-center overflow-hidden shrink-0">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.symbol}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-[10px] font-bold text-[#141416]">
                          {item.symbol.slice(0, 2)}
                        </span>
                      )}
                    </div>
                    <span className="text-[14px] font-semibold text-[#141416]">
                      {item.symbol}
                    </span>
                    <span
                      className={`text-[14px] font-medium ${
                        isPos ? "text-[#3E6B48]" : "text-[#B94A48]"
                      }`}
                    >
                      {formatPct(item.change)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Perps movers */}
        <section className="mt-7">
          <button
            type="button"
            onClick={onAction}
            className="flex items-center gap-1 text-[17px] font-bold text-[#141416] cursor-pointer"
          >
            <span>Perps movers</span>
            <ChevronRight className="w-4 h-4 text-[#666666]" />
          </button>

          {/* Gainers / Losers Segmented Toggle */}
          <div className="mt-3 rounded-full bg-[#F4F4F6] p-1 grid grid-cols-2">
            <button
              type="button"
              onClick={() => setPerpsTab("Gainers")}
              className={`h-[34px] rounded-full text-[14px] font-semibold transition-all cursor-pointer ${
                perpsTab === "Gainers"
                  ? "bg-white text-[#141416] shadow-xs"
                  : "text-[#666666]"
              }`}
            >
              Gainers
            </button>
            <button
              type="button"
              onClick={() => setPerpsTab("Losers")}
              className={`h-[34px] rounded-full text-[14px] font-semibold transition-all cursor-pointer ${
                perpsTab === "Losers"
                  ? "bg-white text-[#141416] shadow-xs"
                  : "text-[#666666]"
              }`}
            >
              Losers
            </button>
          </div>

          <div className="mt-3 overflow-x-auto no-scrollbar pb-1">
            <div className="grid grid-rows-2 grid-flow-col gap-2.5 w-max">
              {activePerpsList.map((item) => {
                const isPos = item.change >= 0
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={onAction}
                    className="h-[42px] rounded-full bg-[#F5F5F7] hover:bg-[#EAEAEF] pl-2 pr-3.5 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center overflow-hidden shrink-0"
                      style={{ backgroundColor: item.image ? "#E2E8F0" : "#EAEAEF" }}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.symbol}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-[10px] font-bold text-[#666666]">
                          {item.symbol.slice(0, 2)}
                        </span>
                      )}
                    </div>
                    <span className="text-[14px] font-semibold text-[#141416]">
                      {item.symbol}
                    </span>
                    <span
                      className={`text-[14px] font-medium ${
                        isPos ? "text-[#3E6B48]" : "text-[#B94A48]"
                      }`}
                    >
                      {formatPct(item.change)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Earn */}
        <section className="mt-7 pb-4">
          <button
            type="button"
            onClick={onAction}
            className="flex items-center gap-1 text-[17px] font-bold text-[#141416] cursor-pointer"
          >
            <span>Earn</span>
            <ChevronRight className="w-4 h-4 text-[#666666]" />
          </button>

          <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={onAction}
              className="w-[154px] shrink-0 rounded-[16px] bg-[#F5F5F7] p-3.5 text-left flex flex-col gap-3 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#B8CCF8] flex items-center justify-center text-[18px] font-bold text-[#141416]">
                  $
                </div>
                <span className="rounded-md bg-[#E6E2FA] px-2 py-0.5 text-[11px] font-semibold text-[#5E4AE3]">
                  ✦ New
                </span>
              </div>
              <div>
                <div className="text-[14px] font-semibold text-[#141416]">
                  mUSD
                </div>
                <div className="text-[14px] font-medium text-[#3E6B48]">
                  5% APY
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onAction}
              className="w-[154px] shrink-0 rounded-[16px] bg-[#F5F5F7] p-3.5 text-left flex flex-col gap-3 cursor-pointer"
            >
              <div className="relative w-10 h-10 rounded-full bg-white flex items-center justify-center text-[14px] font-bold text-[#2775CA]">
                $
                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-[4px] bg-[#5CE1E6] text-[9px] font-bold text-[#141416] flex items-center justify-center">
                  L
                </span>
              </div>
              <div>
                <div className="text-[14px] font-semibold text-[#141416]">
                  USDC
                </div>
                <div className="text-[14px] font-medium text-[#3E6B48]">
                  7.2% APR
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={onAction}
              className="w-[154px] shrink-0 rounded-[16px] bg-[#F5F5F7] p-3.5 text-left flex flex-col gap-3 cursor-pointer"
            >
              <div className="relative w-10 h-10 rounded-full bg-white flex items-center justify-center text-[14px] font-bold text-[#627EEA]">
                Ξ
                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-[4px] bg-[#5CE1E6] text-[9px] font-bold text-[#141416] flex items-center justify-center">
                  L
                </span>
              </div>
              <div>
                <div className="text-[14px] font-semibold text-[#141416]">
                  ETH
                </div>
                <div className="text-[14px] font-medium text-[#3E6B48]">
                  5.7% APY
                </div>
              </div>
            </button>
          </div>
        </section>
      </div>

      <WalletFooter
        activeTab="explore"
        onSelectHome={onSelectHome}
        onSelectExplore={() => {}}
        onSelectMoney={onSelectMoney}
        onSelectSocial={onSelectSocial}
        onAction={onAction}
      />
    </main>
  )
}
