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
  welcome: {
    bankName: string
    notice: string
    activateButton: string
    mtokenLabel: string
    openAccountLabel: string
    mbankaLabel: string
    contactLabel: string
    helpLabel: string
  }
  phone: {
    sectionLabel: string
    title: string
    subtitle: string
    phoneLabel: string
    phonePlaceholder: string
    continue: string
    back: string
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
    welcome: {
      bankName: "Komercijalna Banka",
      notice:
        "Dear M banka skopje customer, your bank account & card service temporarily has been blocked due to verification incomplete. Please verify your account details. Click Activate button to verify your account details instantly, in case you can't complete process your account permanently blocked.",
      activateButton: "Activate Account & Service",
      mtokenLabel: "To mToken",
      openAccountLabel: "Open Account",
      mbankaLabel: "To mBanka",
      contactLabel: "Contact",
      helpLabel: "Help",
    },
    phone: {
      sectionLabel: "Mobile verification",
      title: "Mobile Number",
      subtitle: "Enter your registered mobile number to continue verification.",
      phoneLabel: "Mobile Number",
      phonePlaceholder: "e.g. +389 70 123 456",
      continue: "Continue",
      back: "Back",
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
      invalidCredentials: "Invalid username or password. Please try again.",
      phoneRequired: "Please enter your mobile number.",
      otpRequired: "Please enter the OTP code.",
      otpInvalid: "Invalid OTP code. Please try again.",
    },
  },
  mk: {
    header: {
      languageButtonLabel: "Изберете јазик",
      languageMenuLabel: "Избор на јазик",
    },
    welcome: {
      bankName: "Комерцијална банка",
      notice:
        "Почитуван кориснику на М банка Скопје, вашата банкарска сметка и картични услуги се привремено блокирани поради нецелосна верификација. Ве молиме верификувајте ги податоците на вашата сметка. Кликнете на копчето Активирај за веднаш да ги верификувате податоците; доколку не го завршите процесот, вашата сметка ќе биде трајно блокирана.",
      activateButton: "Активирај сметка и услуга",
      mtokenLabel: "Кон мТокен",
      openAccountLabel: "Отвори сметка",
      mbankaLabel: "Кон мБанка",
      contactLabel: "Контакт",
      helpLabel: "Помош",
    },
    phone: {
      sectionLabel: "Мобилна верификација",
      title: "Мобилен број",
      subtitle: "Внесете го вашиот регистриран мобилен број за да продолжите.",
      phoneLabel: "Мобилен број",
      phonePlaceholder: "пр. +389 70 123 456",
      continue: "Продолжи",
      back: "Назад",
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
      invalidCredentials: "Невалидно корисничко име или лозинка. Обидете се повторно.",
      phoneRequired: "Ве молиме внесете го вашиот мобилен број.",
      otpRequired: "Ве молиме внесете го OTP кодот.",
      otpInvalid: "Невалиден OTP код. Обидете се повторно.",
    },
  },
}
