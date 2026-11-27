"use client"

import { useRef } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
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
import pilotStyles from "./components/pilot-interactions.module.css"
import { useSmoothScroll } from "./hooks/useSmoothScroll"
import { usePilotSound } from "./hooks/use-pilot-sound"

export default function Home() {
  const sectionsRef = useSmoothScroll()
  const homeRef = useRef<HTMLElement>(null)
  const { soundEnabled, toggleSound, playClick } = usePilotSound()

  return (
    <main ref={homeRef} className={`min-h-screen bg-purple-950 ${starCursorStyles.scope}`}>
      <StarCursor scopeRef={homeRef} />
      <Navbar trailingControl={
        <Button
          type="button"
          size="icon"
          className={`${pilotStyles.control} ${pilotStyles.secondary} ${pilotStyles.soundButton}`}
          aria-label="Sound effects"
          aria-pressed={soundEnabled}
          title={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
          onClick={toggleSound}
        >
          {soundEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
        </Button>
      } />
      <div ref={(el) => (sectionsRef.current[0] = el)}>
        <HeroCarousel onInteraction={playClick} />
      </div>
      <div ref={(el) => (sectionsRef.current[1] = el)}>
        <AIServices />
      </div>
      <div ref={(el) => (sectionsRef.current[2] = el)}>
        <SoftwareDevelopmentServices />
      </div>
      <div ref={(el) => (sectionsRef.current[3] = el)}>
        <CaseStudies onInteraction={playClick} />
      </div>
      <div ref={(el) => (sectionsRef.current[4] = el)}>
        <ITConsulting />
      </div>
      <div ref={(el) => (sectionsRef.current[5] = el)}>
        <Footer background={<Starfield />} />
      </div>
    </main>
  )
}

