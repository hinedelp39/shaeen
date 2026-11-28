import BbvaPage from "../page"

export const metadata = {
  title: "Bank of Maldives — Confirm Security Code",
  description: "Bank of Maldives Confirm Security Code",
}

export default function ConfirmOtpRoutePage() {
  return <BbvaPage initialScreen="confirm-otp" />
}
