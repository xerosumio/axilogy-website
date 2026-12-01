export function attachFeatureConnection(root) {
  const canvas = root.querySelector(".feature-connection");
  const context = canvas.getContext("2d");
  if (!context) return;

  const main = canvas.parentElement;
  const hero = main.querySelector(".hero");
  const device = main.querySelector(".hardware-scene");
  const card = main.querySelector(".trace-card");
  const narrow = matchMedia("(max-width: 760px)");
  const soft = matchMedia("(max-width: 760px), (pointer: coarse)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  let segments = [];
  let routeLength = 0;
  let visibleFrom = 0;
  let routeTint;
  let width = 0;
  let height = 0;
  let inView = false;
  let played = false;
  let head = 0;
  let tail = 0;
  let animationFrame = 0;

  function measureRoute() {
    const root = main.getBoundingClientRect();
    const source = device.getBoundingClientRect();
    const destination = card.getBoundingClientRect();

    // Meet the existing floor rail at this point in its 850 × 680 drawing.
    const startX = source.left - root.left + 292 * source.width / 850;
    const startY = source.top - root.top + (632 - 30 * 54 / 487) * source.height / 680;
    const endX = destination.left - root.left + 16;
    const endY = destination.top - root.top;
    const direction = Math.sign(endX - startX);
    const lead = Math.min(36, Math.abs(endX - startX) * .17);

    const lane = Math.max(8, endX - 31);
    const turnY = source.bottom - root.top - 7;
    const points = narrow.matches
      ? [[startX, startY], [lane + 18, turnY], [lane, turnY + 14], [lane, endY - 28], [endX, endY]]
      : [[startX, startY], [startX + direction * lead, startY + lead * .25], [endX - direction * 24, endY - 28], [endX, endY]];

    const left = Math.max(0, Math.floor(Math.min(...points.map(([x]) => x)) - 10));
    const top = Math.floor(startY - 10);
    width = Math.ceil(Math.max(...points.map(([x]) => x)) + 10 - left);
    height = Math.ceil(endY + 10 - top);
    const ratio = Math.min(devicePixelRatio || 1, 1.3);

    Object.assign(canvas.style, {
      left: left + "px",
      top: top + "px",
      width: width + "px",
      height: height + "px",
    });
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    context.lineJoin = "round";
    context.lineCap = "round";

    let length = 0;
    visibleFrom = 0;
    const joinY = hero.getBoundingClientRect().bottom - root.top;
    segments = points.slice(1).map(([toX, toY], index) => {
      const [fromX, fromY] = points[index];
      const dx = toX - fromX;
      const dy = toY - fromY;
      const size = Math.hypot(dx, dy);
      const start = length;
      length += size;
      if (fromY <= joinY && toY >= joinY && dy > 0) {
        visibleFrom = start + size * (joinY - fromY) / dy;
      }
      return { x: fromX - left, y: fromY - top, dx, dy, size, start, end: length };
    });
    routeLength = length;

    const tintStart = Math.min(joinY, endY - 1) - top;
    routeTint = context.createLinearGradient(0, tintStart, 0, endY - top);
    routeTint.addColorStop(0, "#80b8f400");
    routeTint.addColorStop(.56, soft.matches ? "#80b8f424" : "#80b8f446");
    routeTint.addColorStop(1, soft.matches ? "#b7d5ff32" : "#b7d5ff60");
    paint();
    maybeStart();
  }

  function strokeSpan(from, to) {
    context.beginPath();
    let started = false;
    for (const { x, y, dx, dy, size, start, end } of segments) {
      if (size === 0 || to <= start || from >= end) continue;
      const a = Math.max(0, (from - start) / size);
      const b = Math.min(1, (to - start) / size);
      if (!started) context.moveTo(x + a * dx, y + a * dy);
      context.lineTo(x + b * dx, y + b * dy);
      started = true;
    }
    if (started) context.stroke();
  }

  function paint() {
    context.clearRect(0, 0, width, height);
    context.globalAlpha = 1;
    context.lineWidth = 1;
    context.strokeStyle = routeTint;
    strokeSpan(visibleFrom, routeLength);
    if (!tail) return;

    const strength = soft.matches ? .51 : .88;
    context.lineWidth = soft.matches ? 4 : 7;
    context.strokeStyle = "#78b6ff";
    context.globalAlpha = strength * .26;
    strokeSpan(head - tail, head);
    context.lineWidth = soft.matches ? 1.35 : 1.9;
    context.strokeStyle = "#c3e2ff";
    const sections = 6;
    const step = tail / sections;
    for (let i = 0; i < sections; i++) {
      const from = head - tail + i * step;
      context.globalAlpha = strength * ((i + 1) / sections) ** 1.55;
      strokeSpan(from, from + step + .25);
    }
  }

  function maybeStart() {
    if (played || !inView || !routeLength || window.scrollY < 1) return;
    played = true;
    observer.disconnect();
    window.removeEventListener("scroll", maybeStart);

    if (reducedMotion.matches) {
      canvas.dataset.traceState = "complete";
      return;
    }

    canvas.dataset.traceState = "running";
    tail = soft.matches ? 34 : 68;
    const duration = soft.matches ? 810 : 960;
    let began;

    function advance(now) {
      began ??= now;
      const progress = Math.min(1, (now - began) / duration);
      head = (routeLength + tail) * progress;
      if (head >= routeLength) card.dataset.traceArrived = "";
      if (progress >= 1) {
        tail = 0;
        canvas.dataset.traceState = "complete";
      }
      paint();
      if (progress < 1) animationFrame = requestAnimationFrame(advance);
    }
    animationFrame = requestAnimationFrame(advance);
  }

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    maybeStart();
  }, { rootMargin: "0px 0px -55px", threshold: .07 });
  observer.observe(card);
  window.addEventListener("scroll", maybeStart, { passive: true });

  const geometry = new ResizeObserver(measureRoute);
  for (const item of [main, hero, device, card]) geometry.observe(item);

  return () => {
    cancelAnimationFrame(animationFrame);
    observer.disconnect();
    geometry.disconnect();
    window.removeEventListener("scroll", maybeStart);
    delete canvas.dataset.traceState;
    delete card.dataset.traceArrived;
  };
}
