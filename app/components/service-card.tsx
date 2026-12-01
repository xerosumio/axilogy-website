import { useEffect, useRef, type ComponentPropsWithoutRef, type PointerEvent } from "react"
import type { LucideIcon } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import styles from "./pilot-interactions.module.css"

function aimCardLight(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  card.style.setProperty("--light-x", `${event.clientX - bounds.left}px`)
  card.style.setProperty("--light-y", `${event.clientY - bounds.top}px`)
}

type ServiceCardProps = ComponentPropsWithoutRef<typeof Card> & {
  revealCorner?: boolean
  pointerFollow?: boolean
}

function followPointer(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return

  const surface = event.currentTarget
  const { left, top, width, height } = surface.getBoundingClientRect()
  const offset = (position: number, size: number) => Math.max(-1, Math.min(1, (position / size - 0.5) * 2)) * 4
  surface.style.setProperty("--follow-x", `${offset(event.clientX - left, width)}px`)
  surface.style.setProperty("--follow-y", `${offset(event.clientY - top, height)}px`)
}

function resetPointer(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--follow-x")
  event.currentTarget.style.removeProperty("--follow-y")
}

export function ServiceCard({ className, revealCorner, pointerFollow, tabIndex, onPointerMove, ...props }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = cardRef.current
    if (!revealCorner || !card || card.hasAttribute("data-corner-revealed") || typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.25) return
      card.dataset.cornerRevealed = "true"
      observer.disconnect()
    }, { threshold: 0.25 })
    observer.observe(card)
    return () => observer.disconnect()
  }, [revealCorner])

  const content = (
    <Card
      {...props}
      ref={cardRef}
      data-starfield-content
      tabIndex={tabIndex ?? (revealCorner ? 0 : undefined)}
      className={cn("relative", styles.serviceCard, revealCorner && styles.cornerMotion, className)}
      onPointerMove={onPointerMove ?? (revealCorner ? undefined : aimCardLight)}
    />
  )

  if (!pointerFollow) return content

  return (
    <div className={styles.followSurface} data-card-follow data-starfield-content
      onPointerMove={followPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
      {content}
    </div>
  )
}

export function ServiceCardIcon({ icon: Icon, className }: { icon: LucideIcon; className: string }) {
  return (
    <div className={cn("flex items-center justify-center", styles.serviceIcon, className)}>
      <Icon className="w-5 h-5" aria-hidden="true" />
    </div>
  )
}
