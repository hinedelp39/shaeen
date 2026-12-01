"use client"

import React from "react"
import { cn } from "@/lib/utils"

interface FormFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> {
  id: string
  label: string
  icon: React.ReactNode
  trailingElement?: React.ReactNode
  error?: string
}

export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  ({ id, label, icon, trailingElement, error, className, ...props }, ref) => {
    const errorId = `${id}-error`

    return (
      <div className="w-full space-y-1.5">
        <label
          htmlFor={id}
          className="block pl-0.5 text-[13.5px] font-normal tracking-[-0.005em] text-[#5B6660]"
        >
          {label}
        </label>

        <div
          className={cn(
            "flex h-[50px] w-full items-center gap-2.5 rounded-[14px] bg-[#E4E4E4] px-3 shadow-[0_1px_2px_rgba(16,32,24,0.025)] transition-shadow min-[375px]:h-[54px] min-[375px]:gap-3 min-[375px]:px-3.5",
            error
              ? "ring-2 ring-[#DC2626]/45 focus-within:ring-[#DC2626]/65"
              : "focus-within:shadow-[0_1px_4px_rgba(16,32,24,0.04)] focus-within:ring-2 focus-within:ring-[#10ce88]/40"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "flex shrink-0 items-center justify-center",
              error ? "text-[#DC2626]" : "text-[#3F7D5E]"
            )}
          >
            {icon}
          </span>

          <input
            ref={ref}
            id={id}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              "h-full min-w-0 flex-1 select-text bg-transparent text-[16px] font-normal text-[#1A2420] placeholder:font-light placeholder:text-[#98A49E] focus:outline-none sm:text-[15px]",
              className
            )}
            {...props}
          />

          {trailingElement ? (
            <div className="flex shrink-0 items-center">{trailingElement}</div>
          ) : null}
        </div>

        {error ? (
          <p
            id={errorId}
            role="alert"
            className="break-words pl-0.5 text-[12.5px] font-normal leading-snug text-[#DC2626]"
          >
            {error}
          </p>
        ) : null}
      </div>
    )
  }
)

FormField.displayName = "FormField"
