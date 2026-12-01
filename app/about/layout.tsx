import Navbar from "../components/navbar"
import Footer from "../components/footer"
import { ContinuousSky } from "../components/continuous-sky"
import sky from "../components/continuous-sky.module.css"
import theme from "../components/site-theme.module.css"

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className={`${sky.opening} ${theme.aboutSky}`} data-continuous-sky>
        <ContinuousSky />
        {children}
        <Footer continuousBackground />
      </div>
    </>
  )
}
