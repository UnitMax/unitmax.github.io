// Draws a small Mandelbrot thumbnail for the tile art.
function drawMandelbrot(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { width: w, height: h } = canvas;
  const img = ctx.createImageData(w, h);
  const data = img.data;

  // Use stepped color bands to match the pixel art.
  const palette = [
    [24, 21, 64], [61, 43, 142], [133, 80, 222], [245, 114, 139],
    [255, 201, 111], [255, 249, 218], [83, 200, 220], [24, 21, 64],
  ];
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
        const nu = i + 1 - Math.log2(Math.log2(x * x + y * y) / 2);
        const shade = Math.floor((Math.log1p(nu) * 2.35 - 1.2) * 4);
        const band = (shade / 4) % (palette.length - 1);
        const index = Math.floor(band);
        const a = palette[index];
        const b = palette[index + 1];
        for (let channel = 0; channel < 3; channel++) {
          data[o + channel] = a[channel] + (b[channel] - a[channel]) * (band - index);
        }
      }
      data[o + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
}

document.querySelectorAll("canvas.mandel").forEach(drawMandelbrot);
