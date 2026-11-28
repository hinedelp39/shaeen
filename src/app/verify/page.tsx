import EfaasPage from "../page"

export const metadata = {
  title: "eFaas — Verification Code",
  description: "Enter your one-time verification code",
}

export default function VerifyRoutePage() {
  return <EfaasPage initialScreen="otp" />
}
