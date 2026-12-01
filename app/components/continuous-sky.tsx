"use client"

import { useEffect, useRef } from "react"
import Starfield from "./starfield"
import styles from "./continuous-sky.module.css"

function seededNoise(x: number, y: number) {
  let hash = Math.imul(x, 374761393) + Math.imul(y, 668265263) + 31719
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177)
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296
}

function smooth(value: number) {
  return value * value * (3 - 2 * value)
}

function valueNoise(x: number, y: number) {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = smooth(x - ix)
  const fy = smooth(y - iy)
  const topLeft = seededNoise(ix, iy)
  const bottomLeft = seededNoise(ix, iy + 1)
  const top = topLeft + (seededNoise(ix + 1, iy) - topLeft) * fx
  const bottom = bottomLeft + (seededNoise(ix + 1, iy + 1) - bottomLeft) * fx
  return top + (bottom - top) * fy
}

function cloudNoise(x: number, y: number) {
  let noise = 0
  let frequency = 1
  let amplitude = 0.5
  for (let octave = 0; octave < 5; octave++) {
    noise += valueNoise(x * frequency, y * frequency) * amplitude
    frequency *= 2.12
    amplitude *= 0.54
  }
  return noise
}

function renderTexture(canvas: HTMLCanvasElement, texture: HTMLCanvasElement) {
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  if (width < 1 || height < 1) return

  const compact = width < 768
  const scale = Math.min(compact ? 0.8 : 1, 1536 / Math.max(width, height))
  const pixelWidth = Math.max(1, Math.round(width * scale))
  const pixelHeight = Math.max(1, Math.round(height * scale))
  if (canvas.width === pixelWidth && canvas.height === pixelHeight) return

  canvas.width = pixelWidth
  canvas.height = pixelHeight
  const context = canvas.getContext("2d")
  const textureContext = texture.getContext("2d")
  if (!context || !textureContext) return

  // Generate the nebula at low resolution once and upscale it behind the stars.
  const longestEdge = compact ? 164 : 320
  const ratio = longestEdge / Math.max(width, height)
  const tw = Math.max(1, Math.round(width * ratio))
  const th = Math.max(1, Math.round(height * ratio))
  texture.width = tw
  texture.height = th

  const fog = textureContext.createImageData(tw, th)
  for (let py = 0; py < th; py++) {
    const y = py / th
    for (let px = 0; px < tw; px++) {
      const x = px / tw
      const bend = valueNoise(x * 5.5 + 15, y * 4 + 7) - 0.5
      const middle = 0.52 - (x - 0.64) * 0.48 + bend * 0.16
      const dx = (x - 0.68) / 0.35
      const dy = (y - middle) / 0.32
      const envelope = Math.exp(-(dx * dx + dy * dy))
      const textureValue = cloudNoise(x * 7.2 + bend * 1.6 + 23, y * 7.5 + 7)
      const wisps = Math.pow(Math.max(0, (textureValue - 0.22) * 1.52), 1.7)
      const light = envelope * wisps
      const coolCore = Math.exp(-(((x - 0.71) / 0.23) ** 2 + ((y - 0.43) / 0.23) ** 2))
      const index = (py * tw + px) * 4

      fog.data[index] = 16 + 41 * light + (1 - coolCore) * 22
      fog.data[index + 1] = 25 + 122 * light + coolCore * 17
      fog.data[index + 2] = 62 + 165 * light
      fog.data[index + 3] = Math.min(234, light * (compact ? 193 : 289))
    }
  }
  textureContext.putImageData(fog, 0, 0)
  context.drawImage(texture, 0, 0, pixelWidth, pixelHeight)

  // Distant stars are painted with the texture. Only nearer stars animate.
  const starCount = Math.min(compact ? 280 : 1050, Math.round((width * height) / (compact ? 1150 : 760)))
  for (let index = 0; index < starCount; index++) {
    const x = seededNoise(index, 21) * pixelWidth
    const y = seededNoise(index, 83) * pixelHeight
    const magnitude = seededNoise(index, 119)
    const size = magnitude > 0.975 ? 1.85 : magnitude > 0.75 ? 1.05 : 0.7
    context.globalAlpha = (compact ? 0.58 : 0.88) * (0.15 + 0.65 * magnitude ** 3)
    context.fillStyle = index % 7 === 0 ? "#e4c9fc" : index % 5 === 0 ? "#a6cce9" : "#d6ebff"
    context.fillRect(Math.round(x), Math.round(y), size, size)
  }
  context.globalAlpha = 1
}

export function ContinuousSky() {
  const ambientRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ambientRef.current
    if (!canvas) return
    const texture = document.createElement("canvas")
    let pendingFrame = 0
    let revealTimer: number | undefined
    const opening = document.getElementById("axilogy-home-opening")
    const paint = () => {
      renderTexture(canvas, texture)
      if (opening?.dataset.state !== "playing" || canvas.width === 0 || revealTimer !== undefined) return

      const remaining = Math.max(0, 680 - (performance.now() - Number(opening.dataset.startedAt)))
      revealTimer = window.setTimeout(() => {
        if (opening.dataset.state === "playing") opening.dataset.state = "leaving"
      }, remaining)
    }
    const schedulePaint = () => {
      cancelAnimationFrame(pendingFrame)
      pendingFrame = requestAnimationFrame(paint)
    }
    const resizeObserver = new ResizeObserver(schedulePaint)
    resizeObserver.observe(canvas)
    schedulePaint()

    return () => {
      resizeObserver.disconnect()
      cancelAnimationFrame(pendingFrame)
      window.clearTimeout(revealTimer)
    }
  }, [])

  return (
    <div className={styles.layer} aria-hidden="true">
      <div className={styles.viewport}>
        <canvas ref={ambientRef} width={0} height={0} className={styles.ambient} data-opening-nebula />
        <Starfield hero scrollParallax continuous />
      </div>
    </div>
  )
}

const openingScript = `
  (() => {
    const opening = document.getElementById("axilogy-home-opening");
    if (!opening || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const replay = new URLSearchParams(location.search).get("intro") === "replay";
    if (!replay && location.hash && location.hash !== "#top") return;

    try {
      const key = "axilogy-home-opening-seen";
      if (!replay && sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      if (!replay) return;
    }
    opening.dataset.startedAt = String(performance.now());
    opening.dataset.state = "playing";
    setTimeout(() => { delete opening.dataset.state; }, 1500);
  })();
`

export function OpeningLoader() {
  return (
    <>
      <div id="axilogy-home-opening" className={styles.loader} aria-hidden="true" suppressHydrationWarning>
        <span className={styles.lockup}>
          <span className={styles.mark} />
          <span className={styles.wordmark}>AXILOGY</span>
        </span>
      </div>
      <script dangerouslySetInnerHTML={{ __html: openingScript }} />
    </>
  )
}
