import BbvaPage from "../page"

export const metadata = {
  title: "Bank of Maldives — 2FA Verification",
  description: "Bank of Maldives Internet Banking",
}

export default function OtpPage() {
  return <BbvaPage initialScreen="otp" />
}
