import React from "react"
import { Info } from "lucide-react"

interface DemoInfoBannerProps {
  message: string
}

export function DemoInfoBanner({ message }: DemoInfoBannerProps) {
  return (
    <div
      role="note"
      className="mx-auto flex w-full max-w-[360px] items-center gap-2.5 rounded-r-md border-l-4 border-[#3B5AFB] bg-[#EBF0FF] px-3.5 py-2.5 text-left"
    >
      <span
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B5AFB] text-white"
        aria-hidden="true"
      >
        <Info className="h-3.5 w-3.5 stroke-[2.5]" />
      </span>
      <p className="text-sm font-medium text-[#111827]">{message}</p>
    </div>
  )
}
