export type WordCount = 12 | 15 | 18 | 21 | 24

export type LanguageCode = "en" | "es" | "fr" | "de"

export type RecoveryStep = 1 | 2

export const WORD_COUNT_OPTIONS: readonly WordCount[] = [12, 15, 18, 21, 24]

export const LANGUAGE_OPTIONS: readonly { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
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
    startOverButton: "Open MetaMask",
    replaySplash: "Replay splash",
  },
  es: {
    demoBadge: "Demo interactiva",
    languageLabel: "Seleccionar idioma",
    progressLabel: "Progreso de recuperación",
    heading: "Restaura tu cuenta",
    description:
      "Esta demostración interactiva muestra un flujo de recuperación en dos pasos con valores sintéticos de ejemplo.",
    wordCountLabel: "Seleccionar cantidad de palabras",
    wordsSuffix: "palabras",
    infoBanner: "Solo demostración — nunca ingreses una frase real.",
    phraseGridLabel: "Vista previa sintética de la frase de recuperación",
    wordFieldAriaPrefix: "Palabra de demo",
    continueButton: "Continuar",
    completeHeading: "Recuperación simulada completada",
    completeDescription: (count) =>
      `Se completó el flujo de demostración con ${count} palabras sintéticas de ejemplo. No se enviaron ni guardaron credenciales reales.`,
    completeNotice: "Demostración solo visual — sin conexión a billetera ni servidor.",
    startOverButton: "Volver al paso 1",
    replaySplash: "Repetir inicio",
  },
  fr: {
    demoBadge: "Démo interactive",
    languageLabel: "Choisir la langue",
    progressLabel: "Progression de récupération",
    heading: "Restaurer votre compte",
    description:
      "Cette démonstration interactive présente un parcours de récupération en deux étapes avec des valeurs fictives.",
    wordCountLabel: "Choisir le nombre de mots",
    wordsSuffix: "mots",
    infoBanner: "Démo uniquement — n'entrez jamais une vraie phrase secrète.",
    phraseGridLabel: "Aperçu synthétique de la phrase de récupération",
    wordFieldAriaPrefix: "Mot de démo",
    continueButton: "Continuer",
    completeHeading: "Récupération simulée terminée",
    completeDescription: (count) =>
      `Parcours de démonstration terminé avec ${count} mots fictifs. Aucune donnée réelle n'a été saisie ou transmise.`,
    completeNotice: "Démonstration frontend uniquement — aucun portefeuille connecté.",
    startOverButton: "Retour à l'étape 1",
    replaySplash: "Rejouer l'écran d'accueil",
  },
  de: {
    demoBadge: "Interaktive Demo",
    languageLabel: "Sprache auswählen",
    progressLabel: "Wiederherstellungsfortschritt",
    heading: "Konto wiederherstellen",
    description:
      "Diese interaktive Demo zeigt einen zweistufigen Wiederherstellungsablauf mit synthetischen Platzhalterwerten.",
    wordCountLabel: "Wortanzahl auswählen",
    wordsSuffix: "Wörter",
    infoBanner: "Nur Demo — niemals eine echte Wiederherstellungsphrase eingeben.",
    phraseGridLabel: "Synthetische Demo-Vorschau",
    wordFieldAriaPrefix: "Demo-Wort",
    continueButton: "Weiter",
    completeHeading: "Simulierte Wiederherstellung abgeschlossen",
    completeDescription: (count) =>
      `Demo-Ablauf mit ${count} synthetischen Platzhalterwörtern abgeschlossen. Es wurden keine echten Daten erfasst oder übertragen.`,
    completeNotice: "Reine Frontend-Demo — keine Wallet- oder Serververbindung.",
    startOverButton: "Zurück zu Schritt 1",
    replaySplash: "Splash wiederholen",
  },
}
