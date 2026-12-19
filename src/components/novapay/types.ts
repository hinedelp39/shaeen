export type Language = "en" | "mk"

export type LoginErrorKey =
  | "usernameRequired"
  | "usernameMinLength"
  | "passwordRequired"
  | "invalidCredentials"
  | "phoneRequired"

export type OtpErrorKey = "otpRequired" | "otpInvalid"

export interface LoginFormValues {
  username: string
  password: string
}

export interface LoginFormErrors {
  username?: LoginErrorKey
  password?: LoginErrorKey
}

export interface DemoSession {
  username: string
  signedInAt: string
}
