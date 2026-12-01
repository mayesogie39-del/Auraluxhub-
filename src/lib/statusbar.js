import { pageColor } from "./theme.js";

// Android (Chrome / installed app): the status bar is a system bar that a website cannot draw behind.
// The closest thing to "continuous" is to paint the status bar the exact colour of the carousel's top
// edge, with no fade, so the photo seems to start right at the top of the screen.
export const isAndroid = () => /android/i.test(navigator.userAgent);

export const hex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");

export const rgbHex = (c) => `#${hex(c[0])}${hex(c[1])}${hex(c[2])}`;
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

export function setStatusColor(rgb) {
  let m = document.querySelector('meta[name="theme-color"]');
  if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
  const next = rgb ? `#${hex(rgb[0])}${hex(rgb[1])}${hex(rgb[2])}` : pageColor(); // null = back to the page colour
  if (m.content !== next) m.content = next;

}

// Average colour of the top strip of what is visible of a cover-cropped image in a box of bw x bh.
export function topColor(img, bw, bh) {
  try {
    const nw = img.naturalWidth, nh = img.naturalHeight;
    if (!nw || !nh || !bw || !bh) return null;
    const boxA = bw / bh, imgA = nw / nh;
    let sx = 0, sy = 0, sw = nw, sh = nh;
    if (imgA > boxA) { sw = nh * boxA; sx = (nw - sw) / 2; } else { sh = nw / boxA; sy = (nh - sh) / 2; }
    const c = document.createElement("canvas");
    c.width = 12; c.height = 2;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, sx, sy, sw, Math.max(1, sh * 0.06), 0, 0, 12, 2);
    const d = ctx.getImageData(0, 0, 12, 2).data;
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
    // the hero has a soft dark overlay over the photo; match it so the bar and the photo meet exactly
    const k = 0.85;
    return [(r / n) * k, (g / n) * k, (b / n) * k];
  } catch {
    return null; // image from another address can't be read: fall back to the page colour
  }
}
