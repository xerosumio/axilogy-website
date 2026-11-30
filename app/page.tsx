"use client"

import Navbar from "./components/navbar"
import HeroCarousel from "./components/hero-carousel"
import AIServices from "./components/ai-services"
import SoftwareDevelopmentServices from "./components/software-development-services"
import CaseStudies from "./components/case-studies"
import ITConsulting from "./components/it-consulting"
import Footer from "./components/footer"
import Starfield from "./components/starfield"
import skyStyles from "./components/starfield.module.css"

export default function Home() {
  return (
    <main className={`min-h-screen bg-purple-950 ${skyStyles.scope}`}>
      <Navbar home />
      <div className={skyStyles.opening}>
        <HeroCarousel />
        <AIServices />
      </div>
      <SoftwareDevelopmentServices />
      <CaseStudies />
      <ITConsulting />
      <Footer background={<Starfield entryGlow />} />
    </main>
  )
}

