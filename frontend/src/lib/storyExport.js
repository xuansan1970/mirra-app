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

const PALETTE = {
  light: {
    bg: "#FAFAFC",
    card: "#FFFFFF",
    border: "#E2E5EE",
    ink: "#111318",
    sub: "#525866",
    muted: "#636875",
    track: "#ECEEF4",
    accent: "#0088FF"
  },
  dark: {
    bg: "#0B101D",
    card: "#131B2E",
    border: "#25304A",
    ink: "#F4F6FA",
    sub: "#94A0B8",
    muted: "#7D88A1",
    track: "rgba(255,255,255,0.12)",
    accent: "#3291FF"
  }
};

function toneColor(c, accent) {
  if (c === "green") return "#16A34A";
  if (c === "teal") return "#0E7490";
  if (c === "orange") return "#D97706";
  return accent;
}

export function downloadStoryPng(result, appName, dark, format = "story") {
  const p = dark ? PALETTE.dark : PALETTE.light;
  const isSquare = format === "square";
  const w = 1080;
  const h = isSquare ? 1080 : 1920;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, w, h);

  const pad = isSquare ? 52 : 68;
  const cardTop = isSquare ? 52 : 140;
  const cardH = h - cardTop * 2;
  ctx.fillStyle = p.card;
  ctx.beginPath();
  ctx.roundRect(pad, cardTop, w - pad * 2, cardH, 40);
  ctx.fill();
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  const left = pad + 56;
  const right = w - pad - 56;
  const innerW = right - left;

  // Brand tag
  const brandTxt = /^mirra/i.test(appName) ? appName.toUpperCase() : `MIRRA / ${appName.toUpperCase()}`;
  ctx.font = '700 24px "Be Vietnam Pro", -apple-system, sans-serif';
  const pillW = Math.min(innerW, Math.max(260, ctx.measureText(brandTxt).width + 56));
  ctx.fillStyle = p.accent;
  ctx.beginPath();
  ctx.roundRect(left, cardTop + 56, pillW, 54, 27);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(brandTxt, left + 26, cardTop + 92);

  // Hero metric
  ctx.fillStyle = p.accent;
  ctx.font = `700 ${isSquare ? 104 : 138}px "Be Vietnam Pro", -apple-system, sans-serif`;
  ctx.fillText(result.hero_num || "", left, cardTop + (isSquare ? 236 : 292));

  ctx.fillStyle = p.sub;
  ctx.font = `600 ${isSquare ? 28 : 34}px "Be Vietnam Pro", -apple-system, sans-serif`;
  const afterSubY = wrapText(ctx, result.hero_sub || "", left, cardTop + (isSquare ? 286 : 352), innerW, isSquare ? 36 : 44);

  ctx.fillStyle = p.ink;
  ctx.font = `700 ${isSquare ? 40 : 52}px "Be Vietnam Pro", -apple-system, sans-serif`;
  const afterTitleY = wrapText(ctx, result.title || "", left, Math.max(afterSubY + (isSquare ? 42 : 54), cardTop + (isSquare ? 366 : 454)), innerW, isSquare ? 52 : 66);

  ctx.fillStyle = p.sub;
  ctx.font = `400 ${isSquare ? 27 : 33}px "Be Vietnam Pro", -apple-system, sans-serif`;
  const afterDescY = wrapText(ctx, result.half_free || "", left, afterTitleY + (isSquare ? 28 : 42), innerW, isSquare ? 38 : 48);

  let by = Math.max(afterDescY + (isSquare ? 44 : 74), cardTop + (isSquare ? 580 : 870));
  const bars = (result.bento || []).slice(0, isSquare ? 3 : 4);
  bars.forEach((b) => {
    ctx.fillStyle = p.ink;
    ctx.font = `600 ${isSquare ? 25 : 31}px "Be Vietnam Pro", -apple-system, sans-serif`;
    ctx.fillText(b.l, left, by);
    ctx.textAlign = "right";
    ctx.fillStyle = p.accent;
    ctx.fillText(b.v, right, by);
    ctx.textAlign = "left";

    ctx.fillStyle = p.track;
    ctx.beginPath();
    ctx.roundRect(left, by + 18, innerW, isSquare ? 16 : 22, 11);
    ctx.fill();

    ctx.fillStyle = toneColor(b.c, p.accent);
    ctx.beginPath();
    ctx.roundRect(left, by + 18, Math.max(36, innerW * ((b.p || 50) / 100)), isSquare ? 16 : 22, 11);
    ctx.fill();
    by += isSquare ? 90 : 132;
  });

  ctx.fillStyle = p.muted;
  ctx.font = `600 ${isSquare ? 23 : 27}px "Be Vietnam Pro", -apple-system, sans-serif`;
  ctx.fillText("MIRRA — Self-Discovery Studio", left, cardTop + cardH - 48);

  const slug = appName.toLowerCase().replace(/^mirra\s*/i, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "card";
  const a = document.createElement("a");
  a.download = `mirra-${slug}-${isSquare ? "1x1" : "9x16"}.png`;
  a.href = c.toDataURL("image/png");
  a.click();
}

export function downloadDnaCardPng(synthesis, dark, format = "story") {
  if (!synthesis) return;
  const p = dark ? PALETTE.dark : PALETTE.light;
  const isSquare = format === "square";
  const w = 1080;
  const h = isSquare ? 1080 : 1920;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, w, h);

  const pad = isSquare ? 52 : 68;
  const cardTop = isSquare ? 52 : 140;
  const cardH = h - cardTop * 2;
  ctx.fillStyle = p.card;
  ctx.beginPath();
  ctx.roundRect(pad, cardTop, w - pad * 2, cardH, 40);
  ctx.fill();
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  const left = pad + 56;
  const right = w - pad - 56;
  const innerW = right - left;

  ctx.fillStyle = p.accent;
  ctx.beginPath();
  ctx.roundRect(left, cardTop + 56, 356, 54, 27);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '700 24px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText(`MIRRA DNA (${synthesis.completed_count || 0}/4)`, left + 26, cardTop + 92);

  ctx.fillStyle = p.accent;
  ctx.font = `700 ${isSquare ? 108 : 146}px "Be Vietnam Pro", -apple-system, sans-serif`;
  ctx.fillText(`${synthesis.overall_index || 0}/100`, left, cardTop + (isSquare ? 240 : 300));

  ctx.fillStyle = p.ink;
  ctx.font = `700 ${isSquare ? 42 : 56}px "Be Vietnam Pro", -apple-system, sans-serif`;
  const afterArch = wrapText(ctx, synthesis.archetype || "MIRRA DNA", left, cardTop + (isSquare ? 326 : 416), innerW, isSquare ? 54 : 68);

  ctx.fillStyle = p.sub;
  ctx.font = `400 ${isSquare ? 26 : 33}px "Be Vietnam Pro", -apple-system, sans-serif`;
  const afterSup = wrapText(ctx, synthesis.superpower || synthesis.tagline || "", left, afterArch + (isSquare ? 26 : 40), innerW, isSquare ? 38 : 48);

  let by = Math.max(afterSup + (isSquare ? 42 : 76), cardTop + (isSquare ? 540 : 860));
  const tones = ["", "teal", "orange", "green"];
  (synthesis.pillars || []).forEach((pil, idx) => {
    ctx.fillStyle = p.ink;
    ctx.font = `600 ${isSquare ? 25 : 31}px "Be Vietnam Pro", -apple-system, sans-serif`;
    ctx.fillText(pil.label, left, by);
    ctx.textAlign = "right";
    ctx.fillStyle = pil.done ? p.accent : p.muted;
    ctx.fillText(pil.done ? `${pil.score}/100` : "—", right, by);
    ctx.textAlign = "left";

    ctx.fillStyle = p.track;
    ctx.beginPath();
    ctx.roundRect(left, by + 18, innerW, isSquare ? 16 : 22, 11);
    ctx.fill();

    if (pil.done) {
      ctx.fillStyle = toneColor(tones[idx], p.accent);
      ctx.beginPath();
      ctx.roundRect(left, by + 18, Math.max(36, innerW * (pil.score / 100)), isSquare ? 16 : 22, 11);
      ctx.fill();
    }
    by += isSquare ? 88 : 132;
  });

  ctx.fillStyle = p.muted;
  ctx.font = `600 ${isSquare ? 23 : 27}px "Be Vietnam Pro", -apple-system, sans-serif`;
  ctx.fillText("MIRRA — Cross-App Identity Blueprint", left, cardTop + cardH - 48);

  const a = document.createElement("a");
  a.download = `mirra-dna-${isSquare ? "1x1" : "9x16"}.png`;
  a.href = c.toDataURL("image/png");
  a.click();
}

export function downloadPairStoryPng(matchResult, code, dark) {
  const p = dark ? PALETTE.dark : PALETTE.light;
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1920;
  const ctx = c.getContext("2d");

  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, 1080, 1920);

  ctx.fillStyle = p.card;
  ctx.beginPath();
  ctx.roundRect(68, 150, 944, 1620, 44);
  ctx.fill();
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  const left = 132;
  const right = 948;
  const innerW = right - left;

  ctx.fillStyle = p.accent;
  ctx.beginPath();
  ctx.roundRect(left, 224, 360, 56, 28);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '700 25px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText(`MIRRA MATCH / ${code}`, left + 26, 261);

  ctx.fillStyle = p.sub;
  ctx.font = '600 38px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText(`${matchResult.host_name}  ×  ${matchResult.guest_name}`, left, 372);

  ctx.fillStyle = p.accent;
  ctx.font = '700 172px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText(`${matchResult.score}%`, left, 558);

  ctx.fillStyle = p.ink;
  ctx.font = '700 46px "Be Vietnam Pro", -apple-system, sans-serif';
  const y1 = wrapText(ctx, matchResult.dynamic_label || "Natural Sync Index", left, 650, innerW, 60);

  ctx.fillStyle = p.sub;
  ctx.font = '400 33px "Be Vietnam Pro", -apple-system, sans-serif';
  const y2 = wrapText(ctx, matchResult.strength || "", left, y1 + 36, innerW, 48);

  let by = Math.max(y2 + 80, 1040);
  (matchResult.dimensions || []).forEach((dim) => {
    ctx.fillStyle = p.ink;
    ctx.font = '600 31px "Be Vietnam Pro", -apple-system, sans-serif';
    ctx.fillText(dim.label, left, by);
    ctx.textAlign = "right";
    ctx.fillStyle = p.accent;
    ctx.fillText(`${dim.score}%`, right, by);
    ctx.textAlign = "left";

    ctx.fillStyle = p.track;
    ctx.beginPath();
    ctx.roundRect(left, by + 20, innerW, 22, 11);
    ctx.fill();

    ctx.fillStyle = toneColor(dim.tone, p.accent);
    ctx.beginPath();
    ctx.roundRect(left, by + 20, Math.max(40, innerW * (dim.score / 100)), 22, 11);
    ctx.fill();
    by += 130;
  });

  ctx.fillStyle = p.muted;
  ctx.font = '600 27px "Be Vietnam Pro", -apple-system, sans-serif';
  ctx.fillText("MIRRA — Compare your profile in 30 seconds", left, 1696);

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
