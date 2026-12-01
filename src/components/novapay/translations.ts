import type { Language, LoginErrorKey, OtpErrorKey } from "./types"

export interface LanguageOption {
  code: Language
  label: string
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "en", label: "EN (English)" },
  { code: "mk", label: "MK (Македонски)" },
]

export interface Translations {
  header: {
    languageButtonLabel: string
    languageMenuLabel: string
  }
  login: {
    sectionLabel: string
    title: string
    subtitle: string
    usernameLabel: string
    usernamePlaceholder: string
    passwordLabel: string
    passwordPlaceholder: string
    showPassword: string
    hidePassword: string
    submit: string
    loading: string
  }
  otp: {
    sectionLabel: string
    title: string
    subtitle: string
    codeLabel: string
    codePlaceholder: string
    verify: string
    verifying: string
    backToLogin: string
  }
  loadingOverlay: {
    pleaseWait: string
  }
  session: {
    title: string
    description: string
    username: string
    sessionTime: string
    backToLogin: string
  }
  errors: Record<LoginErrorKey | OtpErrorKey, string>
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    header: {
      languageButtonLabel: "Select language",
      languageMenuLabel: "Language selection",
    },
    login: {
      sectionLabel: "mBank login",
      title: "Login",
      subtitle:
        "Enter your username and password to login into the internet bank.",
      usernameLabel: "Username",
      usernamePlaceholder: "Enter your username",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter your password",
      showPassword: "Show password",
      hidePassword: "Hide password",
      submit: "Log in",
      loading: "Loading...",
    },
    otp: {
      sectionLabel: "OTP Verification",
      title: "OTP Verification",
      subtitle: "Enter the verification code sent to your registered number.",
      codeLabel: "OTP Code",
      codePlaceholder: "Enter OTP code",
      verify: "Verify",
      verifying: "Verifying...",
      backToLogin: "Back to login",
    },
    loadingOverlay: {
      pleaseWait: "Please wait...",
    },
    session: {
      title: "Demo Sign-In Successful",
      description:
        "Authenticated locally with mock prototype data. No credentials were sent or stored.",
      username: "Username",
      sessionTime: "Session time",
      backToLogin: "Back to login",
    },
    errors: {
      usernameRequired: "Please enter your username.",
      usernameMinLength: "Username must be at least 3 characters.",
      passwordRequired: "Please enter your password.",
      otpRequired: "Please enter the OTP code.",
      otpInvalid: "Invalid OTP code. Please try again.",
    },
  },
  mk: {
    header: {
      languageButtonLabel: "Изберете јазик",
      languageMenuLabel: "Избор на јазик",
    },
    login: {
      sectionLabel: "mBank најава",
      title: "Најава",
      subtitle:
        "Внесете го вашето корисничко име и лозинка за најава во интернет банката.",
      usernameLabel: "Корисничко име",
      usernamePlaceholder: "Внесете корисничко име",
      passwordLabel: "Лозинка",
      passwordPlaceholder: "Внесете лозинка",
      showPassword: "Прикажи лозинка",
      hidePassword: "Сокриј лозинка",
      submit: "Најави се",
      loading: "Се вчитува...",
    },
    otp: {
      sectionLabel: "OTP верификација",
      title: "OTP верификација",
      subtitle:
        "Внесете го кодот за верификација испратен на вашиот регистриран уред.",
      codeLabel: "OTP код",
      codePlaceholder: "Внесете OTP код",
      verify: "Потврди",
      verifying: "Се проверува...",
      backToLogin: "Назад кон најава",
    },
    loadingOverlay: {
      pleaseWait: "Ве молиме почекајте...",
    },
    session: {
      title: "Успешна демо најава",
      description:
        "Автентикацијата е извршена локално со тест податоци. Податоците не се испраќаат ниту зачувуваат.",
      username: "Корисничко име",
      sessionTime: "Време на сесија",
      backToLogin: "Назад кон најава",
    },
    errors: {
      usernameRequired: "Ве молиме внесете корисничко име.",
      usernameMinLength: "Корисничкото име мора да содржи најмалку 3 карактери.",
      passwordRequired: "Ве молиме внесете лозинка.",
      otpRequired: "Ве молиме внесете го OTP кодот.",
      otpInvalid: "Невалиден OTP код. Обидете се повторно.",
    },
  },
}
