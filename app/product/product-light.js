import { path, gradient, stageMark, markRim, placeMarkPoint } from "./product-artwork";

export function attachProductLight(root, setReflection) {
  const trigger = root.querySelector(".hardware-trigger");
  const light = root.querySelector(".hardware-light");
  const glow = light.getContext("2d");
  if (!glow) return;

  const compactView = matchMedia("(max-width: 760px), (pointer: coarse)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const { x, y, scale } = stageMark;
  const turn = [...markRim, markRim[0]].map((point) => placeMarkPoint(x, y, scale, point));

  let length = 0;
  const sides = turn.slice(1).map(([toX, toY], index) => {
    const [fromX, fromY] = turn[index];
    const dx = toX - fromX;
    const dy = toY - fromY;
    const sideLength = Math.hypot(dx, dy);
    const begins = length;
    length += sideLength;
    return { fromX, fromY, dx, dy, sideLength, begins, ends: length };
  });

  const sizeLight = new ResizeObserver(([{ contentRect }]) => {
    const pixelRatio = Math.min(devicePixelRatio || 1, 1.35);
    light.width = Math.max(1, Math.round(contentRect.width * pixelRatio));
    light.height = Math.max(1, Math.round(contentRect.height * pixelRatio));
    glow.setTransform(light.width / 850, 0, 0, light.height / 680, 0, 0);
    glow.lineJoin = "round";
    glow.lineCap = "round";
  });
  sizeLight.observe(light);

  function traceRange(from, to) {
    glow.beginPath();
    let started = false;
    for (const { fromX, fromY, dx, dy, sideLength, begins, ends } of sides) {
      if (from >= ends || to <= begins) continue;
      const start = Math.max(0, (from - begins) / sideLength);
      const end = Math.min(1, (to - begins) / sideLength);
      if (!started) glow.moveTo(fromX + dx * start, fromY + dy * start);
      glow.lineTo(fromX + dx * end, fromY + dy * end);
      started = true;
    }
    if (started) glow.stroke();
  }

  let playing = false;
  let animationFrame = 0;
  let pointerFrame = 0;
  let latestPointer;
  let stopTimer = 0;
  const inputs = new AbortController();

  function trackPointer(event) {
    if (event.pointerType !== "mouse" || compactView.matches || reducedMotion.matches) return;
    latestPointer = event;
    if (pointerFrame) return;

    pointerFrame = requestAnimationFrame(() => {
      pointerFrame = 0;
      const { left, top, width, height } = trigger.getBoundingClientRect();
      if (!width || !height) return;
      const x = Math.max(-1, Math.min(1, (latestPointer.clientX - left) / width * 2 - 1));
      const y = Math.max(-1, Math.min(1, (latestPointer.clientY - top) / height * 2 - 1));
      setReflection({ x, y, strength: 1 });
    });
  }

  function clearReflection() {
    cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    setReflection(null);
  }

  function play(soft) {
    if (playing) return;
    playing = true;
    light.dataset.active = "";
    const strength = soft ? .55 : .94;

    function stop() {
      glow.clearRect(0, 0, 850, 680);
      delete light.dataset.active;
      playing = false;
      if (soft) setReflection(null);
    }

    if (reducedMotion.matches) {
      glow.strokeStyle = "#c7e9ff";
      glow.lineWidth = 2.5;
      glow.globalAlpha = strength * .52;
      traceRange(0, length);
      stopTimer = window.setTimeout(stop, 260);
      return;
    }

    const tail = soft ? 230 : 270;
    const duration = soft ? 1060 : 1280;
    let began;

    function advance(now) {
      began ??= now;
      const elapsed = now - began;
      glow.clearRect(0, 0, 850, 680);
      if (elapsed >= duration) {
        stop();
        return;
      }

      if (soft) {
        const progress = elapsed / 560;
        setReflection(progress > 0 && progress < 1 && !reducedMotion.matches ? {
          x: progress * 1.5 - .75,
          y: -.2,
          strength: .54 * Math.sin(progress * Math.PI),
        } : null);
      }

      const head = (length + tail) * elapsed / duration;
      const band = tail / 8;
      glow.lineWidth = soft ? 5.5 : 8;
      glow.strokeStyle = "#79b8ff";
      glow.globalAlpha = strength * .23;
      traceRange(head - tail, head);
      glow.lineWidth = soft ? 2.8 : 3.3;
      glow.strokeStyle = "#c6e6ff";
      for (let index = 0; index < 8; index++) {
        const from = head - tail + index * band;
        glow.globalAlpha = strength * ((index + 1) / 8) ** 1.6;
        traceRange(from, from + band + 1);
      }

      animationFrame = requestAnimationFrame(advance);
    }
    animationFrame = requestAnimationFrame(advance);
  }

  trigger.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && !compactView.matches) play(false);
    trackPointer(event);
  }, { signal: inputs.signal });
  trigger.addEventListener("pointermove", trackPointer, { signal: inputs.signal });
  trigger.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") clearReflection();
  }, { signal: inputs.signal });
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) clearReflection();
  }, { signal: inputs.signal });
  trigger.addEventListener("click", (event) => {
    play(event.pointerType === "touch" || compactView.matches);
  }, { signal: inputs.signal });

  return () => {
    inputs.abort();
    sizeLight.disconnect();
    cancelAnimationFrame(animationFrame);
    window.clearTimeout(stopTimer);
    clearReflection();
    delete light.dataset.active;
  };
}

export function drawProductIcons(root) {
  const iconDrawings = {
    processor: "M8,8 H24 V24 H8 Z M12,12 H20 V20 H12 Z M11,4 V8 M16,4 V8 M21,4 V8 M11,24 V28 M16,24 V28 M21,24 V28 M4,11 H8 M4,16 H8 M4,21 H8 M24,11 H28 M24,16 H28 M24,21 H28",
    document: "M7,5 H19 L25,11 V27 H7 Z M19,5 V11 H25 M11,15 H21 M11,19 H21 M11,23 H18",
    chart: "M5,7 V26 H27 M11,22 V16 M16,22 V12 M21,22 V7 M8,11 L13,8 16,9 24,4",
    image: "M5,6 H27 V26 H5 Z M7,23 L14,15 18,19 21,16 26,22 M21,10 A2,2 0 1,1 20.99,10",
    workflow: "M6,6 H13 V13 H6 Z M20,6 H27 V13 H20 Z M13,20 H20 V27 H13 Z M13,9.5 H20 M9.5,13 V23.5 H13 M23.5,13 V23.5 H20",
    scalable: "M6,18 V6 H18 M6,6 L14,14 M14,26 H26 V14 M26,26 L18,18 M18,6 H26 V14 M14,26 H6 V18",
  };

  for (const canvas of root.querySelectorAll("[data-icon]")) {
    const context = canvas.getContext("2d");
    if (!context) continue;
    const width = canvas.dataset.icon === "privacy" ? 156 : 32;
    const height = canvas.dataset.icon === "privacy" ? 138 : 32;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.scale(ratio, ratio);
    context.lineJoin = "round";
    context.lineCap = "round";

    const icon = canvas.dataset.icon;
    if (icon === "privacy") {
      const tint = gradient(context, [24, 108, 136, 21], [
        [0, "#9478ca22"], [.5, "#a4b8f0"], [1, "#b9d9ff22"],
      ]);
      path(context, "M77,13 L113,30 V56 C113,79 98,96 77,108 C56,96 41,79 41,56 V30 Z", {
        fill: "#3643657a", stroke: tint, width: 1.25,
      });
      path(context, "M77,23 L104,36 V56 C104,73 92,87 77,97 C62,87 50,73 50,56 V36 Z M67,59 L75,67 89,50", {
        stroke: "#b2c8f4a6", width: 1.4,
      });
      path(context, "M3,74 H29 L40,63 M6,83 H25 L36,72 M116,47 L127,36 H151 M120,56 L130,46 H154 M77,108 V132", {
        stroke: tint, width: 1.1,
      });
    } else {
      path(context, iconDrawings[icon], { stroke: "#b0c4fa", width: 1.4 });
    }
  }

}
