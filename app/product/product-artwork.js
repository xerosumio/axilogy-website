function path(context, outline, { fill, stroke, width = 1 }) {
  const shape = new Path2D(outline);
  if (fill) {
    context.fillStyle = fill;
    context.fill(shape);
  }
  if (stroke) {
    context.lineWidth = width;
    context.strokeStyle = stroke;
    context.stroke(shape);
  }
}

function gradient(context, points, stops) {
  const fill = context.createLinearGradient(...points);
  for (const [position, color] of stops) fill.addColorStop(position, color);
  return fill;
}

function glint(context, x, y, radius, color) {
  const fill = context.createRadialGradient(x, y, 0, x, y, radius);
  fill.addColorStop(0, color);
  fill.addColorStop(1, "transparent");
  context.fillStyle = fill;
  context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function ellipse(context, x, y, xRadius, yRadius, angle, fill, stroke, width = 1) {
  context.beginPath();
  context.ellipse(x, y, xRadius, yRadius, angle, 0, Math.PI * 2);
  if (fill) {
    context.fillStyle = fill;
    context.fill();
  }
  if (stroke) {
    context.strokeStyle = stroke;
    context.lineWidth = width;
    context.stroke();
  }
}

const stageMark = { x: 214, y: 42, scale: 6.54 };
const markRim = [[47, 24], [63, 24], [99, 86], [92, 98], [18, 98], [11, 86]];

function placeMarkPoint(x, y, scale, [modelX, modelY]) {
  return [x + (modelX - 11) * scale, y + (modelY - 24) * scale];
}

function markOutline(x, y, scale) {
  const point = (a, b) => placeMarkPoint(x, y, scale, [a, b]).join(",");
  return [
    "M", markRim.map(([a, b]) => point(a, b)).join(" L "), "Z",
    "M", point(63, 24), "L", point(34, 74), point(64, 74),
    "M", point(11, 86), "L", point(70, 86), point(56, 62),
    "M", point(92, 98), "L", point(63, 49), point(48, 74),
  ].join(" ");
}

function drawScenery(context) {
  context.lineJoin = "round";
  context.lineCap = "round";
  drawGround(context);
  drawTriangle(context);
}

function drawHardware(context, reflection) {
  context.lineJoin = "round";
  context.lineCap = "round";
  context.save();
  context.translate(-222, -4);
  context.scale(1.105, 1.075);
  drawBase(context, reflection);
  drawCompactUnit(context);
  drawTower(context, reflection);
  drawCable(context);
  context.restore();

  const rail = gradient(context, [264, 605, 749, 552], [
    [0, "#93b2f300"], [.27, "#9eb6f0c9"], [.62, "#b194fa8f"], [1, "#9671c100"],
  ]);
  path(context, "M 262,632 749,578", { stroke: rail, width: 1.1 });
}

function drawGround(context) {
  context.save();
  context.translate(443, 562);
  context.rotate(-.12);
  context.scale(1, .34);
  glint(context, 0, 0, 366, "#7851bd85");
  glint(context, 170, 30, 173, "#8779f35c");
  glint(context, -108, 13, 218, "#070911f0");
  context.restore();

  const plane = gradient(context, [235, 645, 790, 576], [
    [0, "#8592e800"], [.36, "#829ee133"], [.75, "#b285e855"], [1, "#a77ee900"],
  ]);
  path(context, "M 104,605 261,650 818,584 M 191,620 269,642 771,582", { stroke: plane });
}

function drawTriangle(context) {
  const outline = markOutline(stageMark.x, stageMark.y, stageMark.scale);
  const within = gradient(context, [326, 52, 732, 515], [
    [0, "#878eda1f"], [.4, "#414d881a"], [1, "#51497800"],
  ]);
  path(context, outline, { fill: within, stroke: "#899bdf22", width: 5.5 });
  const edge = gradient(context, [310, 28, 737, 476], [
    [0, "#9cc3ed"], [.22, "#d7e4ff"],
    [.55, "#96a9e3cc"], [.84, "#b89fe7b8"], [1, "#6c629f8c"],
  ]);
  path(context, outline, { stroke: edge, width: 2.65 });
  const topShine = gradient(context, [434, 64, 647, 142], [
    [0, "#d0e6ff00"], [.46, "#daeaff"], [1, "#bcb5eb00"],
  ]);
  path(context, "M 425,84 449.44,42 554.08,42 616,148", { stroke: topShine, width: 1.15 });
}

function drawBase(context, reflection) {
  context.save();
  context.translate(598, 538);
  if (reflection) {
    const { x, y, strength } = reflection;
    context.translate(-x * strength * 12, -y * strength * 4);
  }
  context.rotate(-.09);
  context.scale(1, .17);
  glint(context, 0, 0, 316, "#050712e8");
  context.restore();

  const side = gradient(context, [279, 420, 439, 556], [
    [0, "#1d273b"], [.54, "#343d58"], [.8, "#56516d"], [1, "#8e83a3"],
  ]);
  path(context, "M 285,419 422,536 430,571 Q 424,572 412,562 L 291,470 Q 285,465 285,456 Z", {
    fill: side, stroke: "#5a6382", width: 1.1,
  });
  const face = gradient(context, [530, 462, 563, 581], [
    [0, "#6d7792"], [.23, "#4e576e"], [.79, "#252a40"], [1, "#101629"],
  ]);
  path(context, "M 421,539 587,525 588,469 883,439 880,525 Q 879,534 868,535 L 435,574 Q 427,575 421,565 Z", {
    fill: face, stroke: "#64708d",
  });
  const platform = gradient(context, [361, 413, 568, 541], [
    [0, "#3d4d68"], [.3, "#313b51"], [.54, "#252b43"], [1, "#62657d"],
  ]);
  path(context, "M 285,419 Q 286,411 297,410 L 778,375 Q 792,376 806,385 L 883,431 885,440 588,469 587,525 425,541 Q 420,543 412,536 Z", {
    fill: platform, stroke: "#65738f",
  });
  const bevel = gradient(context, [390, 535, 879, 438], [
    [0, "#8a97ba8c"], [.25, "#c7c5e8"], [.68, "#b3a0da9c"], [1, "#9987cc33"],
  ]);
  path(context, "M 288,423 414,537 Q 419,542 427,541 L 587,525 588,469 882,440", {
    stroke: bevel, width: 1.55,
  });
  path(context, "M 430,565 873,523", { stroke: "#13172989" });
  path(context, "M 435,572 866,533", { stroke: "#8b86ac4d" });
}

function drawCompactUnit(context) {
  path(context, "M 547,299 737,275 827,328 825,425 620,452 549,411 Z", {
    fill: "#111423", stroke: "#a1a9ce80", width: 1.3,
  });
  const glass = gradient(context, [580, 275, 765, 343], [
    [0, "#47526a"], [.34, "#23293e"], [.6, "#11192b"], [1, "#35354d"],
  ]);
  path(context, "M 547,299 732,275 Q 737,274 743,279 L 825,326 615,350 Z", {
    fill: glass, stroke: "#a1a9ce", width: 1.2,
  });

  context.save();
  context.translate(678, 311);
  context.rotate(-.11);
  context.scale(1, .44);
  ellipse(context, 0, 0, 61, 51, 0, "#0c1120", "#a0a9d262", 1.25);
  ellipse(context, 0, 0, 55, 44, 0, "#222b42", "#596884b3", 1.8);
  for (let blade = 0; blade < 7; blade++) {
    path(context, "M 7,-4 C 25,-31 42,-37 49,-27 58,-13 42,3 13,8 Z", {
      fill: "#4a5d7b99", stroke: "#9ba9d24d",
    });
    context.rotate((Math.PI * 2) / 7);
  }
  ellipse(context, 0, 0, 13, 12, 0, "#151e32", "#909cc443");
  context.restore();

  const glassLight = gradient(context, [542, 297, 820, 324], [
    [0, "#88a3e957"], [.5, "#8295c80c"], [.87, "#ad9ee12b"], [1, "#af9ed14d"],
  ]);
  path(context, "M 548,300 730,277 825,327 617,349 Z", { fill: glassLight });
  path(context, "M 619,346 823,325 M 737,278 809,318", { stroke: "#aabbe27d", width: 1.15 });

  const side = gradient(context, [546, 310, 616, 418], [
    [0, "#252e42"], [.55, "#3a435b"], [1, "#242d41"],
  ]);
  path(context, "M 546,310 614,352 614,448 545,405 Z", { fill: side, stroke: "#4b5876" });
  for (let vent = 0; vent < 12; vent++) {
    const x = 553 + vent * 4.6;
    const y = 329 + vent * 2.8;
    path(context, "M " + x + "," + y + " v 49", { stroke: "#141a29", width: 2.35 });
  }

  const chassis = gradient(context, [637, 348, 647, 451], [
    [0, "#8290aa"], [.08, "#505f7c"], [.34, "#49566f"], [.86, "#313c54"], [1, "#171e30"],
  ]);
  path(context, "M 615,350 827,326 827,422 Q 826,426 821,427 L 620,450 Q 615,450 614,445 Z", {
    fill: chassis, stroke: "#7483a0",
  });
  path(context, "M 615,352 825,329 M 616,353 616,444", { stroke: "#c1ccec91", width: 1.15 });

  context.save();
  context.transform(1, -.108, 0, 1, 619, 354);
  path(context, "M 16,39 h 23 v 10 h -23 Z M 52,37 q -3,0 -3,3 q 0,3 3,3 h 12 q 3,0 3,-3 q 0,-3 -3,-3 Z", {
    fill: "#1b2133", stroke: "#a0afcc",
  });
  for (const x of [77, 113]) {
    path(context, "M " + x + ",31 h 23 v 12 h -23 Z", { fill: "#15213c", stroke: "#a4b1c8" });
    path(context, "M " + (x + 3) + ",37 h 17 v 3 h -17 Z", { fill: "#51a0f0" });
  }
  ellipse(context, 153, 36.5, 5.5, 5.5, 0, "#151d2e", "#9eaac3");
  glint(context, 178, 37, 20, "#c9f97536");
  ellipse(context, 178, 37, 9.2, 9.2, 0, "#698847", "#cfed98", 1.25);
  path(context, "M 178,31.8 v 6.5 M 175,33.8 a 4.7,4.7 0 1,0 6,0", { stroke: "#e0f9b3", width: 1.2 });
  context.restore();
}

const towerTop = "M 326,160 Q 330,155 342,154 L 454,148 Q 459,148 465,152 L 543,197 Q 548,201 549,209 L 420,231 Z";
const towerFace = "M 415,222 Q 419,225 426,223 L 549,208 549,483 Q 548,491 541,493 L 426,509 Q 419,510 416,504 Z";

function drawReflection(context, surface, x, y, radius, stretch, opacity) {
  context.save();
  context.clip(new Path2D(surface));
  context.globalAlpha = opacity;
  context.translate(x, y);
  context.rotate(-.33);
  context.scale(1, stretch);
  glint(context, 0, 0, radius, "#b5ddff");
  context.restore();
}

function drawTower(context, reflection) {
  const side = gradient(context, [324, 224, 418, 440], [
    [0, "#20283d"], [.54, "#29334a"], [.9, "#141b2e"], [1, "#0f172a"],
  ]);
  path(context, "M 326,160 417,223 417,507 334,448 Q 326,441 326,428 Z", {
    fill: side, stroke: "#485570", width: 1.2,
  });
  const top = gradient(context, [366, 151, 452, 226], [
    [0, "#76809c"], [.39, "#576480"], [.73, "#7c88a4"], [1, "#9da6c4"],
  ]);
  path(context, towerTop, {
    fill: top, stroke: "#7e89aa", width: 1.3,
  });
  if (reflection) {
    const { x, y, strength } = reflection;
    drawReflection(context, towerTop, 438 + x * 87, 185 + y * 21, 25, 2.25, strength * .37);
  }
  const face = gradient(context, [421, 221, 555, 495], [
    [0, "#64738d"], [.1, "#56647d"], [.38, "#46526a"], [.86, "#2b354a"], [1, "#162137"],
  ]);
  path(context, towerFace, {
    fill: face, stroke: "#8796b1a8", width: 1.2,
  });
  if (reflection) {
    const { x, y, strength } = reflection;
    drawReflection(context, towerFace, 483 + x * 52, 281 + y * 50, 21, 4.3, strength * .32);
  }
  const rim = gradient(context, [414, 226, 541, 221], [
    [0, "#cedbfa"], [.47, "#93a0be"], [1, "#b6bee8af"],
  ]);
  path(context, "M 331,159 413,219 Q 419,225 433,223 L 547,208", { stroke: rim, width: 1.65 });
  path(context, "M 419,231 420,497", { stroke: "#afc2e172", width: 1.2 });
  path(context, "M 430,253 539,243 539,230", { stroke: "#242f44", width: 1.75 });
  path(context, "M 430,255 540,245", { stroke: "#8290aa", width: 0.75 });
  path(context, "M 426,496 541,482", { stroke: "#7181a17d" });

  glint(context, 434, 395, 10, "#d0ff8d54");
  ellipse(context, 434, 395, 3.45, 3.45, 0, "#b8df8a", "#dff7ac");
  path(context, "M 428,407 443,405 443,426 429,428 Z", { fill: "#191f32", stroke: "#8197b6" });
}

function drawCable(context) {
  path(context, "M 433,407 445,410 454,418 452,431 441,430 432,424 Z", {
    fill: "#c7cee0", stroke: "#e9ebf7", width: 1.15,
  });
  path(context, "M 633,395 647,390 664,396 660,407 648,408 643,402 632,401 Z", {
    fill: "#a6b2cd", stroke: "#d0d8eb",
  });
  const lead = "M 448,424 C 478,447 489,465 547,466 C 596,467 659,457 681,437 C 698,424 679,411 657,402";
  path(context, lead, { stroke: "#131a2bd9", width: 6.5 });
  const cable = gradient(context, [446, 424, 679, 437], [
    [0, "#d6deed"], [.47, "#8fa0bb"], [.83, "#60708e"], [1, "#8197b7"],
  ]);
  path(context, lead, { stroke: cable, width: 3.25 });
}

export { path, gradient, stageMark, markRim, placeMarkPoint };

export function attachArtwork(root) {
  const front = root.querySelector(".hardware-front");
  let reflection = null;
  const stages = new Map([
    [root.querySelector(".hardware"), drawScenery],
    [front, (context) => drawHardware(context, reflection)],
  ]);
  const resize = new ResizeObserver((entries) => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    for (const { target, contentRect } of entries) {
      target.width = Math.max(1, Math.round(contentRect.width * ratio));
      target.height = Math.max(1, Math.round(contentRect.height * ratio));
      const context = target.getContext("2d");
      if (!context) continue;
      context.setTransform(target.width / 850, 0, 0, target.height / 680, 0, 0);
      stages.get(target)(context);
    }
  });
  for (const canvas of stages.keys()) resize.observe(canvas);
  return {
    setReflection(next) {
      if (reflection === next) return;
      reflection = next;
      const context = front.getContext("2d");
      if (!context) return;
      context.clearRect(0, 0, 850, 680);
      drawHardware(context, reflection);
    },
    detach: () => resize.disconnect(),
  };
}
