import BbvaPage from "../page"

export const metadata = {
  title: "Bank of Maldives — 2FA Verification",
  description: "Bank of Maldives Internet Banking Portal",
}

export default function VerifyRoutePage() {
  return <BbvaPage initialScreen="otp" />
}
