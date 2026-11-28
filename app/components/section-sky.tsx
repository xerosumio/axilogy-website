import Image from "next/image"
import Starfield from "./starfield"
import styles from "./starfield.module.css"

const heroImage = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dZa9aawTRb3zF9iEg8FgAfMng8BIrk.png"
const sectionImage = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M8KbRforV1gCy3zq5KBtX56fYtD3Fq.png"

export default function SectionSky({
  hero = false,
  scrollParallax = false,
}: { hero?: boolean; scrollParallax?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <div className={hero ? styles.backdrop : `${styles.backdrop} ${styles.incomingBackdrop}`}>
        <div className={`absolute inset-0 z-10 ${hero ? "bg-black/30" : "bg-black/50"}`} />
        <Image
          src={hero ? heroImage : sectionImage}
          alt=""
          fill
          sizes="100vw"
          className={hero ? "object-cover opacity-70 mix-blend-overlay" : "object-cover"}
          priority
          quality={hero ? 100 : undefined}
        />
      </div>
      <Starfield hero={hero} scrollParallax={scrollParallax} entryGlow={!hero} />
    </div>
  )
}
