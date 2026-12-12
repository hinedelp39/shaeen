"use client"

import React, { useState } from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CompletionView } from "./completion-view"
import { DemoInfoBanner } from "./demo-info-banner"
import { LockIllustration } from "./lock-illustration"
import { RecoveryHeader } from "./recovery-header"
import { RecoveryPhraseGrid } from "./recovery-phrase-grid"
import { StepProgress } from "./step-progress"
import {
  RECOVERY_COPY,
  type LanguageCode,
  type RecoveryStep,
  type WordCount,
} from "./types"
import { WordCountSelect } from "./word-count-select"

interface WalletRecoveryDemoProps {
  onReplaySplash?: () => void
}

export function WalletRecoveryDemo({ onReplaySplash }: WalletRecoveryDemoProps) {
  const [language, setLanguage] = useState<LanguageCode>("en")
  const [wordCount, setWordCount] = useState<WordCount>(12)
  const [step, setStep] = useState<RecoveryStep>(1)
  const [words, setWords] = useState<string[]>(() => Array(24).fill(""))
  const [showValidationError, setShowValidationError] = useState(false)

  const copy = RECOVERY_COPY[language]
  const hasMissingWords = words.slice(0, wordCount).some((word) => !word.trim())

  const handleChangeWord = (index: number, value: string) => {
    setWords((prev) => {
      const next = [...prev]
      next[index] = value
      if (showValidationError && !next.slice(0, wordCount).some((w) => !w.trim())) {
        setShowValidationError(false)
      }
      return next
    })
  }

  const handlePasteWords = (startIndex: number, pastedWords: string[]) => {
    setWords((prev) => {
      const next = [...prev]
      pastedWords.forEach((word, offset) => {
        const targetIndex = startIndex + offset
        if (targetIndex < wordCount) {
          next[targetIndex] = word
        }
      })
      if (showValidationError && !next.slice(0, wordCount).some((w) => !w.trim())) {
        setShowValidationError(false)
      }
      return next
    })
  }

  const handleWordCountChange = (nextCount: WordCount) => {
    setWordCount(nextCount)
    setShowValidationError(false)
  }

  const handleContinue = () => {
    const firstMissingIndex = words
      .slice(0, wordCount)
      .findIndex((word) => !word.trim())

    if (firstMissingIndex !== -1) {
      setShowValidationError(true)
      document.getElementById(`demo-word-${firstMissingIndex + 1}`)?.focus()
      return
    }

    setShowValidationError(false)
    setStep(2)
  }

  const handleStartOver = () => {
    setWords(Array(24).fill(""))
    setShowValidationError(false)
    setStep(1)
  }

  return (
    <div className="min-h-dvh max-sm:h-dvh max-sm:overflow-y-auto w-full bg-white font-['Inter',system-ui,-apple-system,BlinkMacSystemFont,sans-serif] text-[#141619] flex flex-col">
      <RecoveryHeader
        language={language}
        onLanguageChange={setLanguage}
        languageLabel={copy.languageLabel}
      />

      <main className="flex-1 flex flex-col items-center justify-start sm:justify-center px-3 pt-2 pb-8 sm:px-6 sm:py-10">
        <div className="w-full max-w-[760px] rounded-[24px] border border-[#E5E7EB] bg-white px-3 py-6 sm:px-8 sm:py-10">
          <StepProgress currentStep={step} ariaLabel={copy.progressLabel} />

          {step === 1 ? (
            <div className="mt-6 space-y-5 sm:mt-7 sm:space-y-6">
              <div className="text-center">
                <LockIllustration />

                <h1 className="mt-4 text-[26px] font-bold tracking-tight text-[#141619] sm:text-[28px]">
                  {copy.heading}
                </h1>

                <p className="mx-auto mt-2.5 max-w-[360px] sm:max-w-md text-[15px] leading-snug text-[#2D3138]">
                  {copy.description}
                </p>
              </div>

              <WordCountSelect
                value={wordCount}
                onChange={handleWordCountChange}
                label={copy.wordCountLabel}
                wordsSuffix={copy.wordsSuffix}
              />

              <DemoInfoBanner message={copy.infoBanner} />

              <RecoveryPhraseGrid
                wordCount={wordCount}
                values={words}
                onChangeWord={handleChangeWord}
                onPasteWords={handlePasteWords}
                gridLabel={copy.phraseGridLabel}
                fieldAriaPrefix={copy.wordFieldAriaPrefix}
                showErrors={showValidationError}
              />

              {showValidationError && hasMissingWords && (
                <p
                  role="alert"
                  className="text-center text-sm font-medium text-[#DC2626]"
                >
                  Please fill in all {wordCount} recovery phrase words to continue.
                </p>
              )}

              <div className="max-sm:sticky max-sm:bottom-0 max-sm:z-10 max-sm:bg-white/95 max-sm:backdrop-blur-sm max-sm:pt-3 max-sm:pb-1">
                <Button
                  type="button"
                  onClick={handleContinue}
                  className="h-12 w-full rounded-full bg-[#3B5AFB] text-base font-medium text-white shadow-none hover:bg-[#2F4CEB] focus-visible:ring-2 focus-visible:ring-[#3B5AFB] focus-visible:ring-offset-2 transition-colors cursor-pointer"
                >
                  {copy.continueButton}
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-8">
              <CompletionView
                wordCount={wordCount}
                heading={copy.completeHeading}
                description={copy.completeDescription(wordCount)}
                notice={copy.completeNotice}
                startOverLabel={copy.startOverButton}
                onStartOver={handleStartOver}
              />
            </div>
          )}
        </div>

        {onReplaySplash && (
          <button
            type="button"
            onClick={onReplaySplash}
            className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#6B7280] hover:text-[#141619] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5AFB] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.replaySplash}
          </button>
        )}
      </main>
    </div>
  )
}
