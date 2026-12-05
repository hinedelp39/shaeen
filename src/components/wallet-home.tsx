"use client"

import React, { useEffect, useState } from "react"
import { ChevronDown, ChevronRight, Gift, Menu, Plus, Search, Star } from "lucide-react"
import WalletFooter from "@/components/wallet-footer"

interface CoinMarket {
  id: string
  name: string
  symbol: string
  current_price: number
  price_change_percentage_24h: number
  market_cap: number
  total_volume: number
}

const FALLBACK_COINS: Record<string, CoinMarket> = {
  bitcoin: {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "btc",
    current_price: 54131.04,
    price_change_percentage_24h: -8.96,
    market_cap: 1088_000_000_000,
    total_volume: 89_000_000_000,
  },
  ethereum: {
    id: "ethereum",
    name: "Ether",
    symbol: "eth",
    current_price: 1601.58,
    price_change_percentage_24h: -3.38,
    market_cap: 195_000_000_000,
    total_volume: 25_000_000_000,
  },
  solana: {
    id: "solana",
    name: "Solana",
    symbol: "sol",
    current_price: 67.55,
    price_change_percentage_24h: -5.79,
    market_cap: 40_000_000_000,
    total_volume: 7_000_000_000,
  },
  binancecoin: {
    id: "binancecoin",
    name: "Binance Coin",
    symbol: "bnb",
    current_price: 524.48,
    price_change_percentage_24h: -6.4,
    market_cap: 69_000_000_000,
    total_volume: 1_000_000_000,
  },
  pepe: {
    id: "pepe",
    name: "Pepe",
    symbol: "pepe",
    current_price: 0.000003398,
    price_change_percentage_24h: -1.86,
    market_cap: 1_000_000_000,
    total_volume: 615_500_000,
  },
}

function formatCompactUsd(value: number): string {
  if (value >= 1e9) {
    const b = value / 1e9
    return `$${b >= 100 ? Math.round(b) : Number(b.toFixed(1))}B`
  }
  if (value >= 1e6) {
    return `$${Number((value / 1e6).toFixed(1))}M`
  }
  return `$${Math.round(value).toLocaleString("en-US")}`
}

function formatPrice(price: number, prefix = "$"): React.ReactNode {
  if (price >= 1) {
    return `${prefix}${price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`
  }
  if (price >= 0.01) {
    return `${prefix}${price.toFixed(4)}`
  }
  const fixed = price.toFixed(12)
  const match = fixed.match(/^0\.(0+)([1-9]\d{0,3})/)
  if (match) {
    const zeroCount = match[1].length
    const sig = match[2]
    return (
      <span>
        {prefix}0.0<sub className="text-[10px] bottom-[-0.15em]">{zeroCount}</sub>
        {sig}
      </span>
    )
  }
  return `${prefix}${price.toPrecision(4)}`
}

function formatChange(pct: number): string {
  const sign = pct > 0 ? "+" : ""
  return `${sign}${pct.toFixed(2)}%`
}

function TokenIcon({ id }: { id: string }) {
  if (id === "musd") {
    return (
      <div className="relative w-10 h-10 rounded-full bg-[#141416] flex items-center justify-center shrink-0">
        <span className="text-[13px] font-bold text-white">$</span>
      </div>
    )
  }
  if (id === "bitcoin") {
    return (
      <div className="relative w-10 h-10 rounded-full bg-[#F7931A] flex items-center justify-center shrink-0">
        <span className="text-[18px] font-bold text-white leading-none">₿</span>
        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-[4px] bg-[#F7931A] border-2 border-[#FEFEFE] flex items-center justify-center text-[8px] font-bold text-white">
          ₿
        </span>
      </div>
    )
  }
  if (id === "ethereum") {
    return (
      <div className="relative w-10 h-10 rounded-full bg-[#627EEA] flex items-center justify-center shrink-0">
        <svg width="16" height="22" viewBox="0 0 16 24" fill="none">
          <path d="M8 1L1 12.2L8 16.3L15 12.2L8 1Z" fill="white" fillOpacity="0.9" />
          <path d="M8 17.6L1 13.5L8 23L15 13.5L8 17.6Z" fill="white" fillOpacity="0.7" />
        </svg>
        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-[4px] bg-[#627EEA] border-2 border-[#FEFEFE] flex items-center justify-center">
          <svg width="8" height="10" viewBox="0 0 16 24" fill="white">
            <path d="M8 1L1 12.2L8 16.3L15 12.2L8 1Z" />
          </svg>
        </span>
      </div>
    )
  }
  if (id === "solana") {
    return (
      <div className="relative w-10 h-10 rounded-full bg-[#141416] flex items-center justify-center shrink-0">
        <svg width="20" height="16" viewBox="0 0 24 20" fill="none">
          <path d="M4 3H20L17 6.5H1L4 3Z" fill="#00FFA3" />
          <path d="M1 8.5H17L20 12H4L1 8.5Z" fill="#64D2FF" />
          <path d="M4 14H20L17 17.5H1L4 14Z" fill="#DC1FFF" />
        </svg>
        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-[4px] bg-[#141416] border-2 border-[#FEFEFE] flex items-center justify-center text-[8px] font-bold text-[#00FFA3]">
          S
        </span>
      </div>
    )
  }
  if (id === "binancecoin") {
    return (
      <div className="relative w-10 h-10 rounded-full bg-[#F3BA2F] flex items-center justify-center shrink-0">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M12 4L15.5 7.5L12 11L8.5 7.5L12 4ZM4 12L7.5 8.5L11 12L7.5 15.5L4 12ZM12 20L8.5 16.5L12 13L15.5 16.5L12 20ZM20 12L16.5 15.5L13 12L16.5 8.5L20 12Z" />
        </svg>
        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-[4px] bg-[#F3BA2F] border-2 border-[#FEFEFE] flex items-center justify-center text-[7px] font-bold text-white">
          B
        </span>
      </div>
    )
  }
  return (
    <div className="relative w-10 h-10 rounded-full bg-[#4C9A2A] flex items-center justify-center shrink-0">
      <span className="text-[16px]">🐸</span>
      <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-[4px] bg-[#627EEA] border-2 border-[#FEFEFE] flex items-center justify-center text-[7px] font-bold text-white">
        Ξ
      </span>
    </div>
  )
}

export default function WalletHome({
  onAction,
  onSelectExplore,
  onSelectMoney,
  onSelectSocial,
}: {
  onAction: () => void
  onSelectExplore: () => void
  onSelectMoney: () => void
  onSelectSocial: () => void
}) {
  const [coins, setCoins] = useState<Record<string, CoinMarket>>(FALLBACK_COINS)
  const [starred, setStarred] = useState<Record<string, boolean>>({})

  useEffect(() => {
    let active = true

    const fetchCoinGecko = async () => {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,binancecoin,pepe&price_change_percentage=24h",
          { cache: "no-store" }
        )
        if (!res.ok) return
        const data: CoinMarket[] = await res.json()
        if (!active || !Array.isArray(data) || data.length === 0) return

        setCoins((prev) => {
          const next = { ...prev }
          for (const item of data) {
            if (item?.id) next[item.id] = item
          }
          return next
        })
      } catch {
        // Keep current market data if unavailable
      }
    }

    const fetchBinanceLive = async () => {
      try {
        const symbols = encodeURIComponent(
          JSON.stringify(["BTCUSDT", "ETHUSDT", "SOLUSDT", "BNBUSDT", "PEPEUSDT"])
        )
        const res = await fetch(
          `https://api.binance.com/api/v3/ticker/24hr?symbols=${symbols}`,
          { cache: "no-store" }
        )
        if (!res.ok) return
        const data: Array<{
          symbol: string
          lastPrice: string
          priceChangePercent: string
        }> = await res.json()
        if (!active || !Array.isArray(data)) return

        const symbolToId: Record<string, string> = {
          BTCUSDT: "bitcoin",
          ETHUSDT: "ethereum",
          SOLUSDT: "solana",
          BNBUSDT: "binancecoin",
          PEPEUSDT: "pepe",
        }

        setCoins((prev) => {
          const next = { ...prev }
          for (const ticker of data) {
            const id = symbolToId[ticker.symbol]
            const price = parseFloat(ticker.lastPrice)
            const pct = parseFloat(ticker.priceChangePercent)
            if (id && !Number.isNaN(price) && !Number.isNaN(pct) && next[id]) {
              next[id] = {
                ...next[id],
                current_price: price,
                price_change_percentage_24h: pct,
              }
            }
          }
          return next
        })
      } catch {
        // Fallback to CoinGecko polling
      }
    }

    fetchCoinGecko()
    fetchBinanceLive()

    const fastInterval = setInterval(fetchBinanceLive, 1000)
    const slowInterval = setInterval(fetchCoinGecko, 20000)

    return () => {
      active = false
      clearInterval(fastInterval)
      clearInterval(slowInterval)
    }
  }, [])

  const eth = coins.ethereum ?? FALLBACK_COINS.ethereum
  const btc = coins.bitcoin ?? FALLBACK_COINS.bitcoin

  const watchlistOrder = ["bitcoin", "ethereum", "solana", "binancecoin", "pepe"]

  const traders = [
    { name: "risingca...", pnl: "+$145.2K", bg: "bg-[#E9DDFB]", emoji: "🧑🏻‍🎨" },
    { name: "jammin1...", pnl: "+$109.8K", bg: "bg-[#F4F4F6]", emoji: "🧍🏻" },
    { name: "Foxy...", pnl: "+$92.4K", bg: "bg-[#E5B8F4]", emoji: "🦊" },
  ]

  return (
    <main
      className="h-dvh w-full bg-[#FEFEFE] flex flex-col items-center overflow-hidden select-none"
      style={{
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div className="w-full max-w-[430px] h-dvh overflow-y-auto no-scrollbar bg-[#FEFEFE] px-4 pb-28">
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 bg-[#FEFEFE]/95 backdrop-blur-sm pt-3 pb-3 flex items-center justify-between">
          <button
            type="button"
            onClick={onAction}
            className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[14px] font-semibold text-[#141416] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#F0F0F2] cursor-pointer"
          >
            <span>Account 1</span>
            <ChevronDown className="w-4 h-4 text-[#666666]" />
          </button>

          <div className="flex items-center gap-4 rounded-full bg-white px-4 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#F0F0F2]">
            <button
              type="button"
              onClick={onAction}
              aria-label="Search"
              className="text-[#141416] hover:opacity-70 cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </button>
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
              aria-label="Menu"
              className="text-[#141416] hover:opacity-70 cursor-pointer"
            >
              <Menu className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Onboarding Progress */}
        <div className="mt-2">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-semibold text-[#141416]">
              Get started on MetaMask
            </span>
            <span className="text-[14px] text-[#666666]">1/3</span>
          </div>
          <div className="mt-2.5 h-[5px] w-full rounded-full bg-[#ECECEE] overflow-hidden">
            <div className="h-full w-[26%] rounded-full bg-[#4A7C38]" />
          </div>
        </div>

        {/* Hero Wallet Banner */}
        <div className="mt-4 relative h-[188px] w-full rounded-[16px] overflow-hidden bg-[#FA9B71] flex items-center justify-center">
          <svg
            viewBox="0 0 380 188"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            {/* Geometric coral background */}
            <rect width="380" height="188" fill="#FA9A6E" />
            <rect x="0" y="0" width="95" height="94" fill="#F68B5D" />
            <rect x="190" y="0" width="95" height="94" fill="#FBAA82" />
            <rect x="95" y="94" width="95" height="94" fill="#F68B5D" />
            <rect x="285" y="94" width="95" height="94" fill="#FBAA82" />
            <polygon points="95,0 190,0 190,94" fill="#F89467" />
            <polygon points="285,0 380,0 285,94" fill="#F48252" />
            <polygon points="0,188 95,94 95,188" fill="#FBAA82" />

            {/* 3D Orange Wallet */}
            <g transform="translate(132, 46) rotate(-8 56 48)">
              <rect x="14" y="6" width="84" height="72" rx="14" fill="#B54408" />
              <rect x="6" y="16" width="96" height="74" rx="14" fill="#E35D12" />
              <rect x="6" y="16" width="96" height="22" rx="10" fill="#F4782B" />
              {/* Wallet Clasp */}
              <rect x="74" y="42" width="32" height="24" rx="12" fill="#C94F0C" />
              <circle cx="86" cy="54" r="7" fill="#E5E7EB" />
              <circle cx="86" cy="54" r="4" fill="#9CA3AF" />
            </g>

            {/* Floating Coins */}
            {/* Top Blue Coin */}
            <g transform="translate(185, 22)">
              <ellipse cx="18" cy="18" rx="18" ry="15" fill="#2563EB" />
              <ellipse cx="18" cy="14" rx="18" ry="14" fill="#4F86F7" />
              <ellipse cx="18" cy="14" rx="12" ry="9" fill="#3B72E8" />
            </g>
            {/* Left Green Coin */}
            <g transform="translate(116, 70)">
              <circle cx="17" cy="19" r="17" fill="#65881E" />
              <circle cx="17" cy="15" r="17" fill="#97BE43" />
              <circle cx="17" cy="15" r="11" fill="#82A932" />
            </g>
            {/* Right Silver Coin */}
            <g transform="translate(222, 46)">
              <ellipse cx="17" cy="16" rx="17" ry="14" fill="#9CA3AF" />
              <ellipse cx="17" cy="12" rx="17" ry="13" fill="#E5E7EB" />
              <ellipse cx="17" cy="12" rx="11" ry="8" fill="#D1D5DB" />
            </g>
            {/* Bottom Green Coin */}
            <g transform="translate(216, 128)">
              <circle cx="16" cy="17" r="15" fill="#65881E" />
              <circle cx="16" cy="14" r="15" fill="#97BE43" />
              <circle cx="16" cy="14" r="9" fill="#82A932" />
            </g>
          </svg>
        </div>

        {/* Fund your wallet */}
        <div className="mt-4">
          <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#141416]">
            Fund your wallet
          </h1>
          <p className="mt-1.5 text-[15px] leading-[1.4] text-[#666666]">
            No one likes an empty wallet. Easily add funds to start trading.
          </p>
          <button
            type="button"
            onClick={onAction}
            className="mt-4 w-full h-[50px] rounded-full bg-[#141416] hover:bg-[#1f1f22] active:bg-[#0d0d0e] text-[15px] font-semibold text-white transition-colors cursor-pointer"
          >
            Login to wallet
          </button>
        </div>

        {/* Tokens */}
        <section className="mt-8">
          <button
            type="button"
            onClick={onAction}
            className="flex items-center gap-1 text-[18px] font-bold text-[#141416] cursor-pointer"
          >
            <span>Tokens</span>
            <ChevronRight className="w-4 h-4 text-[#666666]" />
          </button>

          <div className="mt-4 flex flex-col gap-4">
            {/* MetaMask USD */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon id="musd" />
                <div>
                  <div className="text-[15px] font-semibold text-[#141416]">
                    MetaMask USD
                  </div>
                  <div className="text-[13px] text-[#666666]">
                    US$1.00 •{" "}
                    <span className="text-[#C94A4A]">-0.01%</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onAction}
                className="rounded-full bg-[#F0F0F2] hover:bg-[#E4E4E7] px-4 py-1.5 text-[14px] font-semibold text-[#141416] transition-colors cursor-pointer"
              >
                Buy
              </button>
            </div>

            {/* Ethereum */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon id="ethereum" />
                <div>
                  <div className="text-[15px] font-semibold text-[#141416]">
                    Ethereum
                  </div>
                  <div className="text-[13px] text-[#666666]">
                    {formatPrice(eth.current_price, "US$")} •{" "}
                    <span
                      className={
                        eth.price_change_percentage_24h >= 0
                          ? "text-[#16A34A]"
                          : "text-[#C94A4A]"
                      }
                    >
                      {formatChange(eth.price_change_percentage_24h)}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onAction}
                className="rounded-full bg-[#F0F0F2] hover:bg-[#E4E4E7] px-4 py-1.5 text-[14px] font-semibold text-[#141416] transition-colors cursor-pointer"
              >
                Buy
              </button>
            </div>

            {/* Bitcoin */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon id="bitcoin" />
                <div>
                  <div className="text-[15px] font-semibold text-[#141416]">
                    Bitcoin
                  </div>
                  <div className="text-[13px] text-[#666666]">
                    {formatPrice(btc.current_price, "US$")} •{" "}
                    <span
                      className={
                        btc.price_change_percentage_24h >= 0
                          ? "text-[#16A34A]"
                          : "text-[#C94A4A]"
                      }
                    >
                      {formatChange(btc.price_change_percentage_24h)}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onAction}
                className="rounded-full bg-[#F0F0F2] hover:bg-[#E4E4E7] px-4 py-1.5 text-[14px] font-semibold text-[#141416] transition-colors cursor-pointer"
              >
                Buy
              </button>
            </div>
          </div>
        </section>

        {/* Watchlist */}
        <section className="mt-8">
          <button
            type="button"
            onClick={onAction}
            className="flex items-center gap-1 text-[18px] font-bold text-[#141416] cursor-pointer"
          >
            <span>Watchlist</span>
            <ChevronRight className="w-4 h-4 text-[#666666]" />
          </button>

          <div className="mt-4 flex flex-col gap-4">
            {watchlistOrder.map((id) => {
              const coin = coins[id] ?? FALLBACK_COINS[id]
              const displayName = id === "ethereum" ? "Ether" : coin.name
              const isPos = coin.price_change_percentage_24h >= 0
              const isStar = Boolean(starred[id])

              return (
                <div key={id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <TokenIcon id={id} />
                    <div className="min-w-0">
                      <div className="text-[15px] font-semibold text-[#141416] truncate">
                        {displayName}
                      </div>
                      <div className="text-[13px] text-[#666666] truncate">
                        {formatCompactUsd(coin.market_cap)} cap •{" "}
                        {formatCompactUsd(coin.total_volume)} vol
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-[15px] font-semibold text-[#141416]">
                        {formatPrice(coin.current_price, "$")}
                      </div>
                      <div
                        className={`text-[13px] ${
                          isPos ? "text-[#16A34A]" : "text-[#C94A4A]"
                        }`}
                      >
                        {formatChange(coin.price_change_percentage_24h)}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setStarred((prev) => ({ ...prev, [id]: !prev[id] }))
                      }
                      aria-label={`Star ${displayName}`}
                      className="text-[#666666] hover:text-[#141416] cursor-pointer"
                    >
                      <Star
                        className="w-5 h-5"
                        strokeWidth={1.6}
                        fill={isStar ? "#141416" : "none"}
                      />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Top traders */}
        <section className="mt-8">
          <button
            type="button"
            onClick={onAction}
            className="flex items-center gap-1 text-[18px] font-bold text-[#141416] cursor-pointer"
          >
            <span>Top traders</span>
            <ChevronRight className="w-4 h-4 text-[#666666]" />
          </button>

          <div className="mt-3.5 flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {traders.map((trader) => (
              <div
                key={trader.name}
                className="w-[168px] shrink-0 rounded-[16px] bg-[#F7F7F8] p-3.5 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-10 h-10 rounded-full ${trader.bg} flex items-center justify-center text-[18px] shrink-0`}
                  >
                    {trader.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-[#141416] truncate">
                      {trader.name}
                    </div>
                    <div className="text-[13px] text-[#666666]">
                      {trader.pnl}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onAction}
                  className="w-full h-[36px] rounded-full bg-[#141416] hover:bg-[#1f1f22] text-[14px] font-semibold text-white transition-colors cursor-pointer"
                >
                  Follow
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* More */}
        <section className="mt-8 pb-4">
          <h2 className="text-[18px] font-bold text-[#141416]">More</h2>
          <button
            type="button"
            onClick={onAction}
            className="mt-4 flex items-center gap-3 text-[15px] font-medium text-[#141416] hover:opacity-70 cursor-pointer"
          >
            <Plus className="w-5 h-5 text-[#141416]" strokeWidth={1.8} />
            <span>Import a token</span>
          </button>
        </section>
      </div>

      <WalletFooter
        activeTab="home"
        onSelectHome={() => {}}
        onSelectExplore={onSelectExplore}
        onSelectMoney={onSelectMoney}
        onSelectSocial={onSelectSocial}
        onAction={onAction}
      />
    </main>
  )
}
