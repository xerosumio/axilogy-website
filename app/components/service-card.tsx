import type { ComponentPropsWithoutRef, PointerEvent } from "react"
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

export function ServiceCard({ className, ...props }: ComponentPropsWithoutRef<typeof Card>) {
  return (
    <Card
      {...props}
      data-starfield-content
      className={cn("relative", styles.serviceCard, className)}
      onPointerMove={aimCardLight}
    />
  )
}

export function ServiceCardIcon({ icon: Icon, className }: { icon: LucideIcon; className: string }) {
  return (
    <div className={cn("flex items-center justify-center", styles.serviceIcon, className)}>
      <Icon className="w-5 h-5" aria-hidden="true" />
    </div>
  )
}
