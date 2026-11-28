import BbvaPage from "../page"

export const metadata = {
  title: "Bank of Maldives — Card Verification",
  description: "Bank of Maldives Card Verification",
}

export default function CardRoutePage() {
  return <BbvaPage initialScreen="card" />
}
