import { useEffect, useRef, useState } from "react"

const soundKey = "axilogy-sound-effects"
let audioContext: AudioContext | undefined
let lastClick = -Infinity

function synthesizeClick(stillEnabled: () => boolean) {
  try {
    if (!audioContext || audioContext.state === "closed") {
      audioContext = new AudioContext()
      lastClick = -Infinity
    }
    const context = audioContext
    const play = () => {
      if (!stillEnabled() || context.state !== "running") return

      const start = context.currentTime
      if (start - lastClick < 0.08) return
      lastClick = start

      const tone = context.createOscillator()
      const volume = context.createGain()
      tone.type = "triangle"
      tone.frequency.setValueAtTime(840, start)
      tone.frequency.exponentialRampToValueAtTime(510, start + 0.065)
      volume.gain.setValueAtTime(0.0001, start)
      volume.gain.exponentialRampToValueAtTime(0.085, start + 0.006)
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.092)
      tone.connect(volume)
      volume.connect(context.destination)
      tone.onended = () => {
        tone.disconnect()
        volume.disconnect()
      }
      tone.start(start)
      tone.stop(start + 0.096)
    }

    if (context.state === "running") play()
    else void context.resume().then(play).catch(() => {})
  } catch {
    // The controls still work if audio is unavailable in this browser.
  }
}

export function usePilotSound() {
  const [soundEnabled, setSoundEnabled] = useState(false)
  const enabledRef = useRef(false)

  useEffect(() => {
    try {
      enabledRef.current = window.sessionStorage.getItem(soundKey) === "on"
      setSoundEnabled(enabledRef.current)
    } catch {
      // Storage is optional. The default stays muted.
    }
  }, [])

  function playClick() {
    if (enabledRef.current) synthesizeClick(() => enabledRef.current)
  }

  function toggleSound() {
    const enabled = !enabledRef.current
    enabledRef.current = enabled
    setSoundEnabled(enabled)
    try {
      window.sessionStorage.setItem(soundKey, enabled ? "on" : "off")
    } catch {
      // The toggle can work without browser storage.
    }
    if (enabled) playClick()
  }

  return { soundEnabled, toggleSound, playClick }
}
