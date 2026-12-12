import React from "react"
import { cn } from "@/lib/utils"
import type { RecoveryStep } from "./types"

interface StepProgressProps {
  currentStep: RecoveryStep
  ariaLabel: string
}

export function StepProgress({ currentStep, ariaLabel }: StepProgressProps) {
  return (
    <nav aria-label={ariaLabel} className="mx-auto w-full max-w-[300px]">
      <ol className="flex items-start justify-between">
        <li
          className="flex flex-col items-center gap-1.5"
          aria-current={currentStep === 1 ? "step" : undefined}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[#3B5AFB] bg-white text-sm font-medium text-[#141619] transition-colors">
            1
          </span>
          <span className="text-xs font-medium text-[#3B5AFB]">1</span>
        </li>

        <li
          aria-hidden="true"
          className="mt-4 flex-1 px-0"
        >
          <div className="relative h-[2px] w-full bg-[#E5E7EB] overflow-hidden">
            <div
              className={cn(
                "h-full bg-[#3B5AFB] transition-all duration-300",
                currentStep === 1 ? "w-1/2" : "w-full"
              )}
            />
          </div>
        </li>

        <li
          className="flex flex-col items-center gap-1.5"
          aria-current={currentStep === 2 ? "step" : undefined}
        >
          <span
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors",
              currentStep === 2
                ? "border-[1.5px] border-[#3B5AFB] bg-white text-[#141619]"
                : "border border-[#E5E7EB] bg-white text-[#6B7280]"
            )}
          >
            2
          </span>
          <span
            className={cn(
              "text-xs font-medium transition-colors",
              currentStep === 2 ? "text-[#3B5AFB]" : "text-[#6B7280]"
            )}
          >
            2
          </span>
        </li>
      </ol>
    </nav>
  )
}
