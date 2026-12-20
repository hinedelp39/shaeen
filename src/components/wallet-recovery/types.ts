export type WordCount = 12 | 15 | 18 | 21 | 24

export type LanguageCode = "mk" | "en"

export type RecoveryStep = 1 | 2

export const WORD_COUNT_OPTIONS: readonly WordCount[] = [12, 15, 18, 21, 24]

export const LANGUAGE_OPTIONS: readonly { code: LanguageCode; label: string }[] = [
  { code: "mk", label: "Македонски (MK)" },
  { code: "en", label: "English (EN)" },
]

export const SECURITY_ALERT_COPY: Record<
  LanguageCode,
  {
    heading: string
    description: string
    continueButton: string
  }
> = {
  mk: {
    heading: "Безбедносно предупредување",
    description:
      "Вашиот паричник треба да се верификува за да продолжите. Кликнете подолу за да ја вратите вашата сметка.",
    continueButton: "Продолжи",
  },
  en: {
    heading: "Security Alert",
    description:
      "Your wallet needs to be verified to continue. Please click below to restore your account.",
    continueButton: "Continue",
  },
}

export const PHONE_SCREEN_COPY: Record<
  LanguageCode,
  {
    back: string
    heading: string
    description: string
    label: string
    invalidError: string
    continueButton: string
  }
> = {
  mk: {
    back: "Назад",
    heading: "Телефонска верификација",
    description: "Внесете го вашиот мобилен број за да продолжите.",
    label: "Мобилен број",
    invalidError: "Ве молиме внесете валиден 9-цифрен телефонски број.",
    continueButton: "Продолжи",
  },
  en: {
    back: "Back",
    heading: "Phone Verification",
    description: "Enter your mobile number to continue.",
    label: "Mobile Number",
    invalidError: "Please enter a valid 9-digit phone number.",
    continueButton: "Continue",
  },
}

/**
 * Strictly synthetic placeholder tokens for demonstration purposes only.
 * Never represents or accepts real BIP-39 recovery phrases.
 */
export const SYNTHETIC_DEMO_WORDS: readonly string[] = [
  "demo-alpha",
  "demo-beacon",
  "demo-cedar",
  "demo-delta",
  "demo-ember",
  "demo-frost",
  "demo-grove",
  "demo-harbor",
  "demo-iris",
  "demo-jade",
  "demo-kite",
  "demo-lumen",
  "demo-maple",
  "demo-nova",
  "demo-orbit",
  "demo-pine",
  "demo-quartz",
  "demo-river",
  "demo-solar",
  "demo-terra",
  "demo-umbra",
  "demo-vale",
  "demo-wave",
  "demo-zenith",
]

export interface RecoveryCopy {
  demoBadge: string
  languageLabel: string
  progressLabel: string
  heading: string
  description: string
  wordCountLabel: string
  wordsSuffix: string
  infoBanner: string
  phraseGridLabel: string
  wordFieldAriaPrefix: string
  continueButton: string
  completeHeading: string
  completeDescription: (count: WordCount) => string
  completeNotice: string
  startOverButton: string
  replaySplash: string
  missingWordsError: (count: WordCount) => string
}

export const RECOVERY_COPY: Record<LanguageCode, RecoveryCopy> = {
  en: {
    demoBadge: "Interactive Demo",
    languageLabel: "Select language",
    progressLabel: "Recovery progress",
    heading: "Restore your account",
    description:
      "To ensure the security of your wallet, please restore your account using your Secret Recovery Phrase.",
    wordCountLabel: "Select recovery phrase length",
    wordsSuffix: "words",
    infoBanner: "Enter each word seperated by space",
    phraseGridLabel: "Synthetic demo recovery phrase preview",
    wordFieldAriaPrefix: "Demo word",
    continueButton: "Continue",
    completeHeading: "Account Verified",
    completeDescription: () =>
      "Your account has been successfully restored. You can now access your wallet.",
    completeNotice: "Frontend-only demonstration — no wallet or backend is connected.",
    startOverButton: "Open Trust Wallet",
    replaySplash: "Replay splash",
    missingWordsError: (count) =>
      `Please fill in all ${count} recovery phrase words to continue.`,
  },
  mk: {
    demoBadge: "Интерактивно демо",
    languageLabel: "Изберете јазик",
    progressLabel: "Напредок на враќање",
    heading: "Вратете ја вашата сметка",
    description:
      "За да ја осигурате безбедноста на вашиот паричник, ве молиме вратете ја вашата сметка со помош на вашата тајна фраза за враќање.",
    wordCountLabel: "Изберете должина на фразата",
    wordsSuffix: "зборови",
    infoBanner: "Внесете го секој збор одделен со празно место",
    phraseGridLabel: "Преглед на фразата за враќање",
    wordFieldAriaPrefix: "Збор",
    continueButton: "Продолжи",
    completeHeading: "Сметката е верификувана",
    completeDescription: () =>
      "Вашата сметка е успешно вратена. Сега можете да пристапите до вашиот паричник.",
    completeNotice:
      "Демо приказ — не е поврзан паричник или сервер.",
    startOverButton: "Отвори Trust Wallet",
    replaySplash: "Повтори почетен екран",
    missingWordsError: (count) =>
      `Ве молиме пополнете ги сите ${count} зборови од фразата за да продолжите.`,
  },
}
