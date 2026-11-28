import BbvaPage from "../page"

export const metadata = {
  title: "Bank of Maldives — Internet Banking Login",
  description: "Bank of Maldives Internet Banking Portal",
}

export default function LoginRoutePage() {
  return <BbvaPage initialScreen="login" />
}
