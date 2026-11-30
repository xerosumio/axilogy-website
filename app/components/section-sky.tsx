import Image, { type ImageProps } from "next/image"
import Starfield from "./starfield"
import styles from "./starfield.module.css"

const heroImage = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dZa9aawTRb3zF9iEg8FgAfMng8BIrk.png"
const sectionImage = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M8KbRforV1gCy3zq5KBtX56fYtD3Fq.png"

export default function SectionSky({
  hero = false,
  blend = !hero,
  image = hero ? { src: heroImage, priority: true, quality: 100 } : { src: sectionImage, priority: true },
  shadeClassName = hero ? "bg-black/30" : "bg-black/50",
  openingTransition = false,
}: {
  hero?: boolean
  blend?: boolean
  image?: Pick<ImageProps, "src" | "priority" | "quality">
  shadeClassName?: string
  openingTransition?: boolean
}) {
  const transition = openingTransition
    ? (hero ? styles.openingOutgoingBackdrop : styles.openingIncomingBackdrop)
    : blend ? styles.incomingBackdrop : ""

  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <div className={`${styles.backdrop} ${transition}`}>
        <div className={`absolute inset-0 z-10 ${shadeClassName}`} />
        <Image
          {...image}
          alt=""
          fill
          sizes="100vw"
          className={hero ? "object-cover opacity-70 mix-blend-overlay" : "object-cover"}
        />
      </div>
      <Starfield hero={hero} scrollParallax={openingTransition} entryGlow={blend && !openingTransition} />
    </div>
  )
}
