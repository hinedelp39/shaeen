import React from "react"

export function NovaPayLogo() {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border border-[#CBEBD9] bg-[#E8F6EE] px-4 py-1.5"
      aria-label="NovaPay"
    >
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
      >
        <rect x="2" y="2" width="20" height="20" rx="6" fill="#0F8A4D" />
        <path
          d="M8 16V8L16 16V8"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[17px] font-semibold tracking-[-0.02em] text-[#0B6B3B]">
        Nova<span className="font-normal text-[#139453]">Pay</span>
      </span>
    </div>
  )
}
