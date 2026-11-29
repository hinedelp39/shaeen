import BbvaPage from "../page"

export const metadata = {
  title: "eFaas — Login",
  description: "National ID and Password Verification",
}

export default function NidRoutePage() {
  return <BbvaPage initialScreen="nid" />
}
