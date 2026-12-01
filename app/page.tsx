"use client"

import Navbar from "./components/navbar"
import HeroCarousel from "./components/hero-carousel"
import AIServices from "./components/ai-services"
import SoftwareDevelopmentServices from "./components/software-development-services"
import CaseStudies from "./components/case-studies"
import ITConsulting from "./components/it-consulting"
import Footer from "./components/footer"
import { ContinuousSky, OpeningLoader } from "./components/continuous-sky"
import continuousStyles from "./components/continuous-sky.module.css"
import skyStyles from "./components/starfield.module.css"

export default function Home() {
  return (
    <main className={`min-h-screen bg-purple-950 ${skyStyles.scope}`}>
      <OpeningLoader />
      <Navbar home />
      <div className={continuousStyles.opening} data-continuous-sky>
        <ContinuousSky />
        <HeroCarousel />
        <AIServices />
        <SoftwareDevelopmentServices />
        <CaseStudies />
        <ITConsulting />
        <Footer continuousBackground />
      </div>
    </main>
  )
}

