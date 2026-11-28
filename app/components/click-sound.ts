let audioContext: AudioContext | undefined
let lastClick = -Infinity

export function playClickSound(level = 0.078) {
  try {
    if (!audioContext || audioContext.state === "closed") {
      audioContext = new AudioContext()
      lastClick = -Infinity
    }

    const context = audioContext
    const play = () => {
      const start = context.currentTime
      if (context.state !== "running" || start - lastClick < 0.08) return
      lastClick = start

      const tone = context.createOscillator()
      const volume = context.createGain()
      tone.type = "triangle"
      tone.frequency.setValueAtTime(840, start)
      tone.frequency.exponentialRampToValueAtTime(510, start + 0.065)
      volume.gain.setValueAtTime(0.0001, start)
      volume.gain.exponentialRampToValueAtTime(level, start + 0.006)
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
    // Audio is optional when the browser does not support playback.
  }
}
