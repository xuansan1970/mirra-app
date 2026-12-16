export function analyzeElementPixels(imgOrVideo, sourceLabel) {
  const c = document.createElement("canvas");
  const sz = 96;
  c.width = sz;
  c.height = sz;
  const ctx = c.getContext("2d");
  ctx.drawImage(imgOrVideo, 0, 0, sz, sz);
  const d = ctx.getImageData(0, 0, sz, sz).data;

  let ls = 0;
  let lq = 0;
  let wd = 0;
  let ll = 0;
  let rl = 0;
  let edgeSum = 0;
  const lumGrid = new Float32Array(sz * sz);

  for (let y = 0; y < sz; y++) {
    for (let x = 0; x < sz; x++) {
      const idx = y * sz + x;
      const i = idx * 4;
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      lumGrid[idx] = lum;
      ls += lum;
      lq += lum * lum;
      wd += d[i] - d[i + 2];
      if (x < sz / 2) ll += lum;
      else rl += lum;
    }
  }

  for (let y = 1; y < sz - 1; y++) {
    for (let x = 1; x < sz - 1; x++) {
      const idx = y * sz + x;
      const gx = Math.abs(lumGrid[idx + 1] - lumGrid[idx - 1]);
      const gy = Math.abs(lumGrid[idx + sz] - lumGrid[idx - sz]);
      edgeSum += gx + gy;
    }
  }

  const n = sz * sz;
  const mean = ls / n;
  const std = Math.sqrt(Math.max(0, lq / n - mean * mean));
  const avgEdge = edgeSum / ((sz - 2) * (sz - 2));

  // Center-crop square preview for clean portrait rendering
  const srcW = imgOrVideo.videoWidth || imgOrVideo.naturalWidth || imgOrVideo.width || 320;
  const srcH = imgOrVideo.videoHeight || imgOrVideo.naturalHeight || imgOrVideo.height || 320;
  const minSide = Math.min(srcW, srcH);
  const sx = Math.max(0, (srcW - minSide) / 2);
  const sy = Math.max(0, (srcH - minSide) / 2);

  const preview = document.createElement("canvas");
  preview.width = 400;
  preview.height = 400;
  preview.getContext("2d").drawImage(imgOrVideo, sx, sy, minSide, minSide, 0, 0, 400, 400);

  return {
    previewDataUrl: preview.toDataURL("image/jpeg", 0.85),
    metrics: {
      light: Math.min(96, Math.max(34, Math.round((mean / 255) * 112))),
      contrast: Math.min(95, Math.max(38, Math.round((std / 80) * 100))),
      warmth: Math.min(94, Math.max(28, Math.round(52 + (wd / n) * 0.72))),
      symmetry: Math.min(96, Math.max(60, Math.round(96 - (Math.abs(ll - rl) / (n / 2)) * 0.65))),
      sharpness: Math.min(96, Math.max(42, Math.round(45 + avgEdge * 1.4))),
      source: sourceLabel
    }
  };
}

export function downloadEnhancedPortrait(dataUrl, enhanceBoost) {
  if (!dataUrl) return;
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas");
    c.width = img.width || 400;
    c.height = img.height || 400;
    const ctx = c.getContext("2d");
    const b = 1 + enhanceBoost * 0.0022;
    const co = 1 + enhanceBoost * 0.0018;
    const s = 1 + enhanceBoost * 0.0012;
    ctx.filter = `brightness(${b}) contrast(${co}) saturate(${s})`;
    ctx.drawImage(img, 0, 0, c.width, c.height);
    const a = document.createElement("a");
    a.download = "mirra-firstglance-enhanced.jpg";
    a.href = c.toDataURL("image/jpeg", 0.92);
    a.click();
  };
  img.src = dataUrl;
}

export function downloadStoryPng(result, appName, dark, format = "story") {
  const isSquare = format === "square";
  const w = 1080;
  const h = isSquare ? 1080 : 1920;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  ctx.fillStyle = dark ? "#0F1422" : "#F4F6FA";
  ctx.fillRect(0, 0, w, h);

  const pad = isSquare ? 56 : 72;
  const cardTop = isSquare ? 56 : 150;
  const cardH = h - cardTop * 2;
  ctx.fillStyle = dark ? "#171F32" : "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(pad, cardTop, w - pad * 2, cardH, 48);
  ctx.fill();

  const left = pad + 56;
  const right = w - pad - 56;
  const innerW = right - left;

  // Pill header
  ctx.fillStyle = "#007AFF";
  ctx.beginPath();
  ctx.roundRect(left, cardTop + 56, 330, 56, 28);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '700 25px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText(`MIRRA · ${appName.toUpperCase()}`, left + 28, cardTop + 93);

  // Hero metric
  ctx.fillStyle = "#007AFF";
  ctx.font = `700 ${isSquare ? 106 : 138}px "Be Vietnam Pro", -apple-system, sans-serif`;
  ctx.fillText(result.hero_num || "", left, cardTop + (isSquare ? 240 : 292));

  ctx.fillStyle = dark ? "#A5B4CC" : "#475569";
  ctx.font = `600 ${isSquare ? 28 : 34}px "Be Vietnam Pro", -apple-system, sans-serif`;
  ctx.fillText(result.hero_sub || "", left, cardTop + (isSquare ? 290 : 352));

  ctx.fillStyle = dark ? "#F2F5FB" : "#0B1220";
  ctx.font = `700 ${isSquare ? 42 : 54}px "Be Vietnam Pro", -apple-system, sans-serif`;
  const afterTitleY = wrapText(ctx, result.title || "", left, cardTop + (isSquare ? 372 : 458), innerW, isSquare ? 54 : 68);

  ctx.fillStyle = dark ? "#CBD5E1" : "#334155";
  ctx.font = `400 ${isSquare ? 28 : 34}px "Be Vietnam Pro", -apple-system, sans-serif`;
  const afterDescY = wrapText(ctx, result.half_free || "", left, afterTitleY + (isSquare ? 28 : 44), innerW, isSquare ? 40 : 50);

  let by = Math.max(afterDescY + (isSquare ? 46 : 74), cardTop + (isSquare ? 590 : 880));
  const bars = (result.bento || []).slice(0, isSquare ? 3 : 4);
  bars.forEach((b) => {
    ctx.fillStyle = dark ? "#F2F5FB" : "#0B1220";
    ctx.font = `600 ${isSquare ? 26 : 32}px "Be Vietnam Pro", -apple-system, sans-serif`;
    ctx.fillText(b.l, left, by);
    ctx.textAlign = "right";
    ctx.fillStyle = "#007AFF";
    ctx.fillText(b.v, right, by);
    ctx.textAlign = "left";

    ctx.fillStyle = dark ? "rgba(255,255,255,.12)" : "rgba(15,23,42,.10)";
    ctx.beginPath();
    ctx.roundRect(left, by + 18, innerW, isSquare ? 16 : 22, 11);
    ctx.fill();

    ctx.fillStyle = b.c === "green" ? "#22C55E" : b.c === "teal" ? "#06B6D4" : b.c === "orange" ? "#F59E0B" : "#007AFF";
    ctx.beginPath();
    ctx.roundRect(left, by + 18, Math.max(36, innerW * ((b.p || 50) / 100)), isSquare ? 16 : 22, 11);
    ctx.fill();
    by += isSquare ? 92 : 132;
  });

  ctx.fillStyle = dark ? "#64748B" : "#64748B";
  ctx.font = `600 ${isSquare ? 24 : 28}px "Be Vietnam Pro", -apple-system, sans-serif`;
  ctx.fillText("MIRRA · Self-Discovery Studio", left, cardTop + cardH - 48);

  const a = document.createElement("a");
  a.download = `mirra-${appName.toLowerCase()}-${isSquare ? "1x1" : "9x16"}.png`;
  a.href = c.toDataURL("image/png");
  a.click();
}

export function downloadPairStoryPng(matchResult, code, dark) {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1920;
  const ctx = c.getContext("2d");

  ctx.fillStyle = dark ? "#0F1422" : "#F4F6FA";
  ctx.fillRect(0, 0, 1080, 1920);

  ctx.fillStyle = dark ? "#171F32" : "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(72, 160, 936, 1600, 52);
  ctx.fill();

  const left = 136;
  const right = 944;
  const innerW = right - left;

  ctx.fillStyle = "#007AFF";
  ctx.beginPath();
  ctx.roundRect(left, 232, 360, 60, 30);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '700 26px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText(`MIRRA MATCH · ${code}`, left + 28, 271);

  ctx.fillStyle = dark ? "#A5B4CC" : "#475569";
  ctx.font = '600 38px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText(`${matchResult.host_name}  ×  ${matchResult.guest_name}`, left, 382);

  ctx.fillStyle = "#007AFF";
  ctx.font = '700 170px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText(`${matchResult.score}%`, left, 566);

  ctx.fillStyle = dark ? "#F2F5FB" : "#0B1220";
  ctx.font = '700 48px "Be Vietnam Pro", -apple-system, sans-serif';
  const y1 = wrapText(ctx, matchResult.dynamic_label || "Natural Sync Index", left, 660, innerW, 62);

  ctx.fillStyle = dark ? "#CBD5E1" : "#334155";
  ctx.font = '400 34px "Be Vietnam Pro", -apple-system, sans-serif';
  const y2 = wrapText(ctx, matchResult.strength || "", left, y1 + 36, innerW, 50);

  let by = Math.max(y2 + 80, 1040);
  (matchResult.dimensions || []).forEach((dim) => {
    ctx.fillStyle = dark ? "#F2F5FB" : "#0B1220";
    ctx.font = '600 32px "Be Vietnam Pro", -apple-system, sans-serif';
    ctx.fillText(dim.label, left, by);
    ctx.textAlign = "right";
    ctx.fillStyle = "#007AFF";
    ctx.fillText(`${dim.score}%`, right, by);
    ctx.textAlign = "left";

    ctx.fillStyle = dark ? "rgba(255,255,255,.12)" : "rgba(15,23,42,.10)";
    ctx.beginPath();
    ctx.roundRect(left, by + 20, innerW, 22, 11);
    ctx.fill();

    ctx.fillStyle = dim.tone === "green" ? "#22C55E" : dim.tone === "teal" ? "#06B6D4" : "#007AFF";
    ctx.beginPath();
    ctx.roundRect(left, by + 20, Math.max(40, innerW * (dim.score / 100)), 22, 11);
    ctx.fill();
    by += 130;
  });

  ctx.fillStyle = "#64748B";
  ctx.font = '600 28px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText("MIRRA · Compare your profile in 30 seconds", left, 1690);

  const a = document.createElement("a");
  a.download = `mirra-match-${code.toLowerCase()}.png`;
  a.href = c.toDataURL("image/png");
  a.click();
}

function wrapText(ctx, txt, x, y, maxW, lh) {
  let line = "";
  let cy = y;
  for (const w of String(txt).split(" ")) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) {
      ctx.fillText(line, x, cy);
      line = w;
      cy += lh;
    } else {
      line = t;
    }
  }
  if (line) ctx.fillText(line, x, cy);
  return cy;
}
