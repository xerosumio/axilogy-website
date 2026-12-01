import { redirect } from "next/navigation"
import { showPricing } from "@/lib/site-visibility"
import Navbar from "../components/navbar"
import Footer from "../components/footer"
import theme from "../components/site-theme.module.css"

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  if (!showPricing) redirect("/product")

  return (
    <div className={theme.surface}>
      <Navbar />
      {children}
      <Footer continuousBackground />
    </div>
  )
}

