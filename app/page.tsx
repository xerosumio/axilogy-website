"use client"

import { useRef } from "react"
import Navbar from "./components/navbar"
import HeroCarousel from "./components/hero-carousel"
import AIServices from "./components/ai-services"
import SoftwareDevelopmentServices from "./components/software-development-services"
import CaseStudies from "./components/case-studies"
import ITConsulting from "./components/it-consulting"
import Footer from "./components/footer"
import StarCursor from "./components/star-cursor"
import Starfield from "./components/starfield"
import starCursorStyles from "./components/star-cursor.module.css"
import skyStyles from "./components/starfield.module.css"

export default function Home() {
  const homeRef = useRef<HTMLElement>(null)

  return (
    <main ref={homeRef} className={`min-h-screen bg-purple-950 ${starCursorStyles.scope} ${skyStyles.home}`}>
      <StarCursor scopeRef={homeRef} />
      <Navbar home />
      <HeroCarousel />
      <AIServices />
      <SoftwareDevelopmentServices />
      <CaseStudies />
      <ITConsulting />
      <Footer background={<Starfield entryGlow />} />
    </main>
  )
}

