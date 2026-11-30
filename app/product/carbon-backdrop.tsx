"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import Image from "next/image"
import styles from "./product-background.module.css"

const carbonFiberImage = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QGHcWGjNR7LqcUVtu2MrF2fjDW7UVm.png"

export default function CarbonBackdrop() {
  const entryRef = useRef<HTMLSpanElement>(null)
  const entered = useInView(entryRef, { once: true, margin: "0px 0px -160px 0px" })

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <span ref={entryRef} className={styles.entry} />
      <div className={styles.viewport}>
        <div className={styles.texture}>
          <Image src={carbonFiberImage} alt="" fill sizes="100vw" priority />
          <div className={styles.shade} />
          <div className={`${styles.highlight}${entered ? ` ${styles.highlightActive}` : ""}`} />
        </div>
      </div>
    </div>
  )
}
