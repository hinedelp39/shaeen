import React, { useRef } from "react"
import type { WordCount } from "./types"

interface RecoveryPhraseGridProps {
  wordCount: WordCount
  values: string[]
  onChangeWord: (index: number, value: string) => void
  onPasteWords: (startIndex: number, words: string[]) => void
  onSubmit?: () => void
  gridLabel: string
  fieldAriaPrefix: string
  showErrors?: boolean
}

export function RecoveryPhraseGrid({
  wordCount,
  values,
  onChangeWord,
  onPasteWords,
  onSubmit,
  gridLabel,
  fieldAriaPrefix,
  showErrors = false,
}: RecoveryPhraseGridProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])
  const slots = Array.from({ length: wordCount }, (_, index) => index)

  const handleChange = (index: number, rawValue: string) => {
    if (rawValue.includes(" ")) {
      const parts = rawValue.trim().split(/\s+/).filter(Boolean)
      if (parts.length > 1) {
        onPasteWords(index, parts)
        const nextIndex = Math.min(index + parts.length, wordCount - 1)
        inputRefs.current[nextIndex]?.focus()
        return
      }

      const cleaned = rawValue.replace(/\s+/g, "")
      onChangeWord(index, cleaned)
      if (cleaned.length > 0) {
        if (index < wordCount - 1) {
          inputRefs.current[index + 1]?.focus()
        } else {
          onSubmit?.()
        }
      }
      return
    }

    onChangeWord(index, rawValue)
  }

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault()
      if (index < wordCount - 1) {
        inputRefs.current[index + 1]?.focus()
      } else {
        onSubmit?.()
      }
      return
    }

    if (e.key === "Backspace" && !values[index] && index > 0) {
      e.preventDefault()
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (
    index: number,
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    const pasted = e.clipboardData.getData("text")
    const parts = pasted.trim().split(/\s+/).filter(Boolean)
    if (parts.length > 1) {
      e.preventDefault()
      onPasteWords(index, parts)
      const nextIndex = Math.min(index + parts.length, wordCount - 1)
      inputRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <section
      aria-label={gridLabel}
      className="rounded-2xl border border-[#E5E7EB] bg-white p-2.5 sm:p-4"
    >
      <div className="grid grid-cols-2 gap-x-2 gap-y-3 sm:gap-x-3.5 sm:gap-y-3.5">
        {slots.map((index) => {
          const wordNumber = index + 1
          const inputId = `demo-word-${wordNumber}`
          const isEmptyError = showErrors && !values[index]?.trim()

          return (
            <div key={inputId} className="flex items-center gap-1.5">
              <label
                htmlFor={inputId}
                className="w-4 sm:w-5 shrink-0 text-right text-[14px] sm:text-[15px] font-normal tabular-nums text-[#141619] select-none"
              >
                {wordNumber}.
              </label>
              <input
                ref={(el) => {
                  inputRefs.current[index] = el
                }}
                id={inputId}
                type="text"
                value={values[index] ?? ""}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={(e) => handlePaste(index, e)}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint={wordNumber < wordCount ? "next" : "done"}
                aria-invalid={isEmptyError || undefined}
                aria-label={`${fieldAriaPrefix} ${wordNumber}`}
                className={`h-11 sm:h-12 w-full min-w-0 rounded-[14px] border bg-white px-3.5 text-sm text-[#141619] transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                  isEmptyError
                    ? "border-[#EF4444] focus-visible:ring-[#EF4444]/30 focus-visible:border-[#EF4444]"
                    : "border-[#D1D5DB] focus-visible:ring-[#3B5AFB]/40 focus-visible:border-[#3B5AFB]"
                }`}
              />
            </div>
          )
        })}
      </div>
    </section>
  )
}
