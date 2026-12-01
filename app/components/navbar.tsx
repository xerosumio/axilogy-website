"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { showPricing } from "@/lib/site-visibility"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { flashControl } from "./pilot-feedback"
import { playClickSound } from "./click-sound"
import styles from "./pilot-interactions.module.css"
import opening from "./home-opening.module.css"
import theme from "./site-theme.module.css"

const mobileLinks = [
  ["Home", "/"],
  ["Services", "/#ai-services"],
  ["Product", "/product"],
  ["About Us", "/about"],
  ["Pricing", "/pricing"],
  ["Contact", "/contact"],
] as const

export default function Navbar({ home = false }: { home?: boolean }) {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const navigateToTop = () => {
    router.push("/")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleAboutUsClick = () => {
    router.push("/about")
    // Add a small delay to ensure the page transition is complete
    setTimeout(() => {
      const visionSection = document.querySelector("section")
      if (visionSection) {
        visionSection.scrollIntoView({ behavior: "smooth" })
      }
    }, 100)
  }

  const handleCallUsNowClick = () => {
    router.push("/contact")
    // Add a small delay to ensure the page transition is complete
    setTimeout(() => {
      const firstSlide = document.querySelector("section")
      if (firstSlide) {
        firstSlide.scrollIntoView({ behavior: "smooth" })
      }
    }, 100)
  }

  const navigateToSection = (sectionId: string) => {
    router.push("/")
    setTimeout(() => {
      const section = document.getElementById(sectionId)
      if (section) {
        section.scrollIntoView({ behavior: "smooth" })
      }
    }, 100)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${home ? "" : theme.navbar}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={navigateToTop}
            onClickCapture={flashControl}
            className={`flex items-center bg-transparent border-none cursor-pointer ${styles.pressable}`}
          >
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview%20(58)-mZibRQ3DsnjQ6LFSiFsepd2zzJs8jI.png"
              alt="Axilogy Logo"
              width={200}
              height={70}
              className={`object-contain ${home ? "" : theme.navLogo}`}
            />
          </button>
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={navigateToTop}
              onClickCapture={flashControl}
              className={`text-white hover:text-white/80 font-medium bg-transparent border-none cursor-pointer ${styles.pressable}`}
            >
              HOME
            </button>
            <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
              <DropdownMenuTrigger
                className={`text-white hover:text-white/80 font-medium ${styles.pressable}`}
                onPointerDown={(event) => {
                  if (event.button === 0 && !event.ctrlKey) flashControl(event)
                }}
                onKeyDown={(event) => {
                  if (!event.repeat && ["Enter", " ", "ArrowDown"].includes(event.key)) flashControl(event)
                }}
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
              >
                SERVICES
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="bg-gray-800 border-gray-700 p-1"
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
              >
                <DropdownMenuItem>
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      navigateToSection("ai-services")
                    }}
                    className={`text-white hover:text-black hover:bg-white w-full text-left p-2 rounded ${styles.pressable}`}
                    onClickCapture={flashControl}
                  >
                    AI Services
                  </button>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      navigateToSection("software-development-services")
                    }}
                    className={`text-white hover:text-black hover:bg-white w-full text-left p-2 rounded ${styles.pressable}`}
                    onClickCapture={flashControl}
                  >
                    Software Development
                  </button>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      navigateToSection("it-consulting")
                    }}
                    className={`text-white hover:text-black hover:bg-white w-full text-left p-2 rounded ${styles.pressable}`}
                    onClickCapture={flashControl}
                  >
                    IT Consulting
                  </button>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <button
                    onClick={() => {
                      setIsOpen(false)
                      navigateToSection("case-studies")
                    }}
                    className={`text-white hover:text-black hover:bg-white w-full text-left p-2 rounded ${styles.pressable}`}
                    onClickCapture={flashControl}
                  >
                    Case Studies
                  </button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <button
              onClick={() => router.push("/product")}
              onClickCapture={flashControl}
              className={`text-white hover:text-white/80 font-medium bg-transparent border-none cursor-pointer ${styles.pressable}`}
            >
              PRODUCT
            </button>
            <button
              onClick={handleAboutUsClick}
              onClickCapture={flashControl}
              className={`text-white hover:text-white/80 font-medium bg-transparent border-none cursor-pointer ${styles.pressable}`}
            >
              ABOUT US
            </button>
            <Button
              variant="default"
              className={`px-6 ${styles.control} ${opening.topContact}`}
              onClickCapture={flashControl}
              onClick={handleCallUsNowClick}
            >
              Call Us Now
            </Button>
          </div>
          <details className={`md:hidden ${theme.mobileMenu}`}>
            <summary aria-label="Menu" onClick={() => playClickSound()}><Menu size={20} aria-hidden="true" /></summary>
            <div className={theme.mobileLinks}>
              {mobileLinks.filter(([, href]) => showPricing || href !== "/pricing").map(([label, href]) => (
                <Link key={href} href={href} onClick={(event) => {
                  flashControl(event)
                  const menu = event.currentTarget.closest("details")
                  if (menu) menu.open = false
                }}>
                  {label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </nav>
  )
}

