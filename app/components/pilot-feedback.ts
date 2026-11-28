import type { MouseEvent } from "react"
import { playClickSound } from "./click-sound"

export function flashControl(event: MouseEvent<HTMLButtonElement>) {
  const button = event.currentTarget
  playClickSound()
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  button.animate?.(
    [
      { boxShadow: "0 0 0 1px rgb(252 193 225 / 90%), inset 0 0 14px rgb(252 193 225 / 46%)" },
      { boxShadow: "0 0 0 5px rgb(252 193 225 / 0%), inset 0 0 14px rgb(252 193 225 / 0%)" },
    ],
    { duration: 160, easing: "ease-out" },
  )
}
