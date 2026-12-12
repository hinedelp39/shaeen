export type WordCount = 12 | 15 | 18 | 21 | 24

export type LanguageCode = "en" | "el"

export type RecoveryStep = 1 | 2

export const WORD_COUNT_OPTIONS: readonly WordCount[] = [12, 15, 18, 21, 24]

export const LANGUAGE_OPTIONS: readonly { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "el", label: "Ελληνικά" },
]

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
  el: {
    demoBadge: "Διαδραστική επίδειξη",
    languageLabel: "Επιλογή γλώσσας",
    progressLabel: "Πρόοδος επαναφοράς",
    heading: "Επαναφορά του λογαριασμού σας",
    description:
      "Για να διασφαλίσετε την ασφάλεια του πορτοφολιού σας, επαναφέρετε τον λογαριασμό σας χρησιμοποιώντας τη Μυστική Φράση Ανάκτησης.",
    wordCountLabel: "Επιλέξτε μήκος φράσης ανάκτησης",
    wordsSuffix: "λέξεις",
    infoBanner:
      "Μόνο για επίδειξη — μην εισάγετε ποτέ πραγματική φράση ανάκτησης.",
    phraseGridLabel: "Προεπισκόπηση φράσης ανάκτησης",
    wordFieldAriaPrefix: "Λέξη",
    continueButton: "Συνέχεια",
    completeHeading: "Ο λογαριασμός επαληθεύτηκε",
    completeDescription: () =>
      "Ο λογαριασμός σας επαναφέρθηκε με επιτυχία. Μπορείτε πλέον να έχετε πρόσβαση στο πορτοφόλι σας.",
    completeNotice:
      "Επίδειξη μόνο στο frontend — δεν υπάρχει σύνδεση με πορτοφόλι ή διακομιστή.",
    startOverButton: "Άνοιγμα Trust Wallet",
    replaySplash: "Επανάληψη αρχικής οθόνης",
    missingWordsError: (count) =>
      `Συμπληρώστε όλες τις ${count} λέξεις της φράσης ανάκτησης για να συνεχίσετε.`,
  },
}
