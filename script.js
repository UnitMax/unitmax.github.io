// Draws a small Mandelbrot thumbnail for the tile art.
function drawMandelbrot(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { width: w, height: h } = canvas;
  const img = ctx.createImageData(w, h);
  const data = img.data;

  // Seahorse valley-ish framing, slightly offset for a nicer composition.
  const cx = -0.65;
  const cy = 0;
  const scale = 3.1 / w;
  const maxIter = 90;

  for (let py = 0; py < h; py++) {
    for (let px = 0; px < w; px++) {
      const x0 = cx + (px - w / 2) * scale;
      const y0 = cy + (py - h / 2) * scale;
      let x = 0;
      let y = 0;
      let i = 0;
      while (x * x + y * y <= 16 && i < maxIter) {
        const xt = x * x - y * y + x0;
        y = 2 * x * y + y0;
        x = xt;
        i++;
      }

      const o = (py * w + px) * 4;
      if (i === maxIter) {
        // Interior: deep indigo
        data[o] = 14;
        data[o + 1] = 16;
        data[o + 2] = 44;
      } else {
        // Smooth colouring through navy → blue → ice.
        const nu = i + 1 - Math.log2(Math.log2(x * x + y * y) / 2);
        const t = Math.min(1, Math.max(0, nu / maxIter)) ** 0.45;
        data[o] = 26 + 200 * t * t;
        data[o + 1] = 34 + 200 * t;
        data[o + 2] = 84 + 171 * Math.sqrt(t);
      }
      data[o + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
}

document.querySelectorAll("canvas.mandel").forEach(drawMandelbrot);
