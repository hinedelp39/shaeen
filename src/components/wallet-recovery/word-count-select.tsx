import React from "react"
import { ChevronDown } from "lucide-react"
import { WORD_COUNT_OPTIONS, type WordCount } from "./types"

interface WordCountSelectProps {
  value: WordCount
  onChange: (count: WordCount) => void
  label: string
  wordsSuffix: string
}

export function WordCountSelect({
  value,
  onChange,
  label,
  wordsSuffix,
}: WordCountSelectProps) {
  return (
    <div className="mx-auto w-full max-w-[300px]">
      <label htmlFor="word-count-select" className="sr-only">
        {label}
      </label>
      <div className="relative">
        <select
          id="word-count-select"
          value={value}
          onChange={(e) => onChange(Number(e.target.value) as WordCount)}
          aria-label={label}
          className="h-12 w-full appearance-none rounded-xl border border-[#D1D5DB] bg-white pl-4 pr-10 text-sm font-normal text-[#141619] transition-colors hover:border-[#6B7280]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5AFB] focus-visible:border-[#3B5AFB] cursor-pointer"
        >
          {WORD_COUNT_OPTIONS.map((count) => (
            <option key={count} value={count}>
              {count} {wordsSuffix}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
