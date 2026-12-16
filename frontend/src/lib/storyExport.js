export function analyzeElementPixels(imgOrVideo, sourceLabel) {
  const c = document.createElement("canvas");
  const sz = 96;
  c.width = sz;
  c.height = sz;
  const ctx = c.getContext("2d");
  ctx.drawImage(imgOrVideo, 0, 0, sz, sz);
  const d = ctx.getImageData(0, 0, sz, sz).data;
  let ls = 0, lq = 0, wd = 0, ll = 0, rl = 0;
  for (let y = 0; y < sz; y++) {
    for (let x = 0; x < sz; x++) {
      const i = (y * sz + x) * 4;
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      ls += lum;
      lq += lum * lum;
      wd += d[i] - d[i + 2];
      if (x < sz / 2) ll += lum;
      else rl += lum;
    }
  }
  const n = sz * sz;
  const mean = ls / n;
  const std = Math.sqrt(Math.max(0, lq / n - mean * mean));

  const preview = document.createElement("canvas");
  preview.width = 320;
  preview.height = 320;
  preview.getContext("2d").drawImage(imgOrVideo, 0, 0, 320, 320);

  return {
    previewDataUrl: preview.toDataURL("image/jpeg", 0.82),
    metrics: {
      light: Math.min(95, Math.max(36, Math.round((mean / 255) * 110))),
      contrast: Math.min(94, Math.max(40, Math.round((std / 82) * 100))),
      warmth: Math.min(92, Math.max(30, Math.round(52 + (wd / n) * 0.7))),
      symmetry: Math.min(94, Math.max(62, Math.round(95 - (Math.abs(ll - rl) / (n / 2)) * 0.65))),
      source: sourceLabel
    }
  };
}

export function downloadStoryPng(result, appName, dark) {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1920;
  const ctx = c.getContext("2d");

  ctx.fillStyle = dark ? "#0F1422" : "#F2F2F7";
  ctx.fillRect(0, 0, 1080, 1920);

  ctx.fillStyle = dark ? "#1A2134" : "#FFFFFF";
  ctx.beginPath();
  ctx.roundRect(72, 160, 936, 1580, 56);
  ctx.fill();

  ctx.fillStyle = "#0088FF";
  ctx.beginPath();
  ctx.roundRect(136, 236, 300, 62, 31);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 28px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(`MIRRA · ${appName.toUpperCase()}`, 166, 277);

  ctx.fillStyle = "#0088FF";
  ctx.font = "700 136px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(result.hero_num || "", 136, 464);

  ctx.fillStyle = dark ? "rgba(235,235,245,.72)" : "rgba(60,60,67,.66)";
  ctx.font = "600 34px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(result.hero_sub || "", 136, 526);

  ctx.fillStyle = dark ? "#F2F5FB" : "#000000";
  ctx.font = "700 54px -apple-system, BlinkMacSystemFont, sans-serif";
  wrapText(ctx, result.title || "", 136, 632, 808, 68);

  ctx.fillStyle = dark ? "rgba(235,235,245,.82)" : "rgba(60,60,67,.78)";
  ctx.font = "400 34px -apple-system, BlinkMacSystemFont, sans-serif";
  wrapText(ctx, result.half_free || "", 136, 780, 808, 48);

  let by = 1046;
  (result.bento || []).slice(0, 4).forEach((b) => {
    ctx.fillStyle = dark ? "#F2F5FB" : "#000000";
    ctx.font = "600 32px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(b.l, 136, by);
    ctx.textAlign = "right";
    ctx.fillStyle = "#0088FF";
    ctx.fillText(b.v, 944, by);
    ctx.textAlign = "left";
    ctx.fillStyle = dark ? "rgba(255,255,255,.12)" : "rgba(120,120,128,.14)";
    ctx.beginPath();
    ctx.roundRect(136, by + 22, 808, 22, 11);
    ctx.fill();
    ctx.fillStyle = b.c === "green" ? "#34C759" : b.c === "teal" ? "#00A3B0" : b.c === "orange" ? "#FF8D28" : "#0088FF";
    ctx.beginPath();
    ctx.roundRect(136, by + 22, Math.max(36, 808 * ((b.p || 50) / 100)), 22, 11);
    ctx.fill();
    by += 130;
  });

  ctx.fillStyle = dark ? "rgba(235,235,245,.48)" : "rgba(60,60,67,.48)";
  ctx.font = "600 30px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("MIRRA · Discover yours in 30 seconds", 136, 1666);

  const a = document.createElement("a");
  a.download = `mirra-${appName.toLowerCase()}-story.png`;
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
}
