import type { SyntheticEvent } from "react"
import { playClickSound } from "./click-sound"

export function flashControl(event: SyntheticEvent<HTMLElement>) {
  const control = event.currentTarget
  playClickSound()
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  control.animate?.(
    [
      { boxShadow: "0 0 0 1px rgb(252 193 225 / 90%), inset 0 0 14px rgb(252 193 225 / 46%)" },
      { boxShadow: "0 0 0 5px rgb(252 193 225 / 0%), inset 0 0 14px rgb(252 193 225 / 0%)" },
    ],
    { duration: 160, easing: "ease-out" },
  )
}
