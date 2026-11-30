// Generates mockup images for every work (public/works/*.jpg), the brand marks
// used in the logo marquee (public/brands/*.svg), and Ahmad's portrait.
// Scenes are drawn as SVG and rasterised with the pre-installed Playwright Chromium
// so the Arabic wordmarks render in Thmanyah Sans.
// Run: npm run gen:images  (fonts are read from scripts/.fonts/*.otf)
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Uses the pre-installed Playwright (resolved via NODE_PATH / global install).
const { chromium } = createRequire(import.meta.url)("playwright");
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const W = 1600;
const H = 1000;

// ---------- colour helpers ----------
const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (amt >= 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
  else { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
  return "#" + [r, g, b].map((c) => clamp(c).toString(16).padStart(2, "0")).join("");
}
let uid = 0;
const id = (p) => `${p}${++uid}`;

// ---------- brand glyphs (drawn in a 100x100 box) ----------
const GLYPHS = {
  rukn: (c) => `<path d="M22 28 H72 V78" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="square"/><rect x="22" y="52" width="16" height="16" fill="${c}"/>`,
  nasj: (c) => `<g fill="${c}"><rect x="18" y="22" width="64" height="12" rx="6"/><rect x="18" y="44" width="64" height="12" rx="6"/><rect x="18" y="66" width="64" height="12" rx="6"/></g><g fill="none" stroke="${c}" stroke-width="7"><path d="M36 14 V86"/><path d="M64 14 V86"/></g>`,
  madar: (c) => `<circle cx="50" cy="50" r="20" fill="${c}"/><ellipse cx="50" cy="50" rx="40" ry="14" fill="none" stroke="${c}" stroke-width="7" transform="rotate(-22 50 50)"/>`,
  sunbula: (c) => `<g fill="${c}"><rect x="34" y="16" width="11" height="68" rx="5.5"/><rect x="55" y="16" width="11" height="68" rx="5.5"/></g><g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M24 30 L34 38"/><path d="M76 30 L66 38"/><path d="M24 48 L34 56"/><path d="M76 48 L66 56"/></g>`,
  lamsa: (c) => `<path d="M50 14 C66 36 74 48 74 60 A24 24 0 0 1 26 60 C26 48 34 36 50 14 Z" fill="${c}"/><circle cx="58" cy="60" r="7" fill="#fff" opacity=".55"/>`,
  waraq: (c) => `<path d="M20 80 C20 40 44 20 82 18 C80 58 60 80 20 80 Z" fill="${c}"/><path d="M24 76 L66 34" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>`,
  dar: (c) => `<path d="M16 48 L50 20 L84 48 V84 H16 Z" fill="none" stroke="${c}" stroke-width="8" stroke-linejoin="round"/><ellipse cx="50" cy="62" rx="11" ry="15" fill="${c}"/><path d="M50 48 C45 58 55 66 50 76" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`,
  basma: (c) => `<path d="M20 46 Q50 86 80 46" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M76 16 L79 25 L88 28 L79 31 L76 40 L73 31 L64 28 L73 25 Z" fill="${c}"/>`,
};

function glyph(key, c, x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s / 100})">${GLYPHS[key](c)}</g>`;
}
// Logo lock-up centred at (cx, cy). size = glyph height.
function logo(brand, c, cx, cy, size, layout = "stack", sub) {
  const fs = size * 0.62;
  if (layout === "row") {
    return `<g>${glyph(brand.key, c, cx + fs * 1.05, cy - size / 2, size)}
      <text x="${cx + fs * 0.75}" y="${cy + fs * 0.32}" text-anchor="start" direction="rtl" font-family="Thmanyah Sans" font-weight="900" font-size="${fs}" fill="${c}">${brand.name}</text></g>`;
  }
  if (layout === "glyph") return glyph(brand.key, c, cx - size / 2, cy - size / 2, size);
  if (layout === "word") {
    return `<text x="${cx}" y="${cy + size * 0.3}" text-anchor="middle" direction="rtl" font-family="Thmanyah Sans" font-weight="900" font-size="${size}" fill="${c}">${brand.name}</text>`;
  }
  return `<g>${glyph(brand.key, c, cx - size / 2, cy - size * 1.05, size)}
    <text x="${cx}" y="${cy + fs * 0.72}" text-anchor="middle" direction="rtl" font-family="Thmanyah Sans" font-weight="900" font-size="${fs}" fill="${c}">${brand.name}</text>
    ${sub ? `<text x="${cx}" y="${cy + fs * 1.3}" text-anchor="middle" direction="rtl" font-family="Thmanyah Sans" font-weight="500" font-size="${fs * 0.3}" fill="${c}" opacity=".75">${sub}</text>` : ""}</g>`;
}

// ---------- scene primitives ----------
function background(c1, c2, opts = {}) {
  const g = id("bg"), r = id("rl"), f = id("fl");
  const floor = opts.floor ?? 720;
  return `<defs>
    <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
    <radialGradient id="${r}" cx=".72" cy=".18" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="${f}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".10"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <filter id="blur18" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="blur8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="blur30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#${g})"/>
  ${opts.pattern || ""}
  ${floor < H ? `<rect y="${floor}" width="${W}" height="${H - floor}" fill="url(#${f})"/>` : ""}
  <rect width="${W}" height="${H}" fill="url(#${r})"/>`;
}
const shadow = (cx, cy, rx, ry, op = 0.35, blur = "blur18") =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${op}" filter="url(#${blur})"/>`;

function cylGrad(base) {
  const g = id("cyl");
  return [g, `<linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${shade(base, -0.22)}"/><stop offset=".3" stop-color="${shade(base, 0.12)}"/>
    <stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${shade(base, -0.3)}"/></linearGradient>`];
}
function flatGrad(base, dir = "v") {
  const g = id("fg");
  const [x2, y2] = dir === "v" ? [0, 1] : [1, 0];
  return [g, `<linearGradient id="${g}" x1="0" y1="0" x2="${x2}" y2="${y2}">
    <stop offset="0" stop-color="${shade(base, 0.1)}"/><stop offset="1" stop-color="${shade(base, -0.12)}"/></linearGradient>`];
}

// Takeaway cup. cx = centre, by = base y, h = height.
function cup(brand, cx, by, h, o) {
  const tw = h * 0.7, bw = tw * 0.76, top = by - h;
  const [g, gd] = cylGrad(o.body);
  const [sg, sgd] = cylGrad(o.sleeve);
  const [lg, lgd] = cylGrad(o.lid);
  const sT = top + h * 0.34, sB = top + h * 0.7;
  const wAt = (y) => tw - (tw - bw) * ((y - top) / h);
  const lidH = h * 0.11;
  return `<defs>${gd}${sgd}${lgd}</defs>
  ${shadow(cx + h * 0.08, by + 6, bw * 0.75, 22, 0.4)}
  <path d="M${cx - tw / 2} ${top} L${cx + tw / 2} ${top} L${cx + bw / 2} ${by} Q${cx} ${by + 10} ${cx - bw / 2} ${by} Z" fill="url(#${g})"/>
  <path d="M${cx - wAt(sT) / 2} ${sT} L${cx + wAt(sT) / 2} ${sT} L${cx + wAt(sB) / 2} ${sB} L${cx - wAt(sB) / 2} ${sB} Z" fill="url(#${sg})"/>
  ${logo(brand, o.ink, cx, (sT + sB) / 2 + h * 0.03, h * 0.14, "stack")}
  <rect x="${cx - tw / 2 - h * 0.03}" y="${top - lidH * 0.55}" width="${tw + h * 0.06}" height="${lidH * 0.6}" rx="${lidH * 0.25}" fill="url(#${lg})"/>
  <path d="M${cx - tw / 2 + h * 0.02} ${top - lidH * 0.5} Q${cx - tw / 2 + h * 0.04} ${top - lidH * 1.25} ${cx - tw * 0.3} ${top - lidH * 1.25} L${cx + tw * 0.3} ${top - lidH * 1.25} Q${cx + tw / 2 - h * 0.04} ${top - lidH * 1.25} ${cx + tw / 2 - h * 0.02} ${top - lidH * 0.5} Z" fill="url(#${lg})"/>
  <path d="M${cx - tw * 0.42} ${top + 4} L${cx - bw * 0.4} ${by - 8}" stroke="#fff" stroke-opacity=".35" stroke-width="${h * 0.025}" stroke-linecap="round"/>`;
}

// Box with visible top and right side. x,y = top-left of front face.
function box(brand, x, y, w, h, o) {
  const d = o.depth ?? w * 0.22;
  const [g, gd] = flatGrad(o.color);
  const stripes = o.stripes
    ? Array.from({ length: Math.floor(w / 14) }, (_, i) => `<rect x="${x + 6 + i * 14}" y="${y}" width="3" height="${h}" fill="#000" opacity=".12"/>`).join("")
    : "";
  return `<defs>${gd}</defs>
  ${shadow(x + w / 2 + d / 2, y + h + 6, w * 0.65, 26, 0.42)}
  <path d="M${x} ${y} L${x + d} ${y - d * 0.55} L${x + w + d} ${y - d * 0.55} L${x + w} ${y} Z" fill="${shade(o.color, 0.18)}"/>
  <path d="M${x + w} ${y} L${x + w + d} ${y - d * 0.55} L${x + w + d} ${y + h - d * 0.55} L${x + w} ${y + h} Z" fill="${shade(o.color, -0.25)}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>
  ${stripes}
  ${o.band ? `<rect x="${x}" y="${y + h * 0.38}" width="${w}" height="${h * 0.24}" fill="${o.band}"/>` : ""}
  ${o.noLogo ? "" : logo(brand, o.ink, x + w / 2, y + h * (o.band ? 0.52 : 0.55), Math.min(w, h) * 0.26, o.layout || "stack")}`;
}

// Shopping bag. x,y = top-left of front.
function bag(brand, x, y, w, h, o) {
  const gw = w * 0.16;
  const [g, gd] = flatGrad(o.color);
  return `<defs>${gd}</defs>
  ${shadow(x + w / 2 + gw / 2, y + h + 8, w * 0.62, 28, 0.42)}
  <path d="M${x + w * 0.24} ${y + 8} C${x + w * 0.24} ${y - h * 0.32} ${x + w * 0.76} ${y - h * 0.32} ${x + w * 0.76} ${y + 8}" fill="none" stroke="${o.handle}" stroke-width="${w * 0.03}" stroke-linecap="round"/>
  <path d="M${x + w} ${y} L${x + w + gw} ${y + h * 0.04} L${x + w + gw} ${y + h + 4} L${x + w} ${y + h} Z" fill="${shade(o.color, -0.28)}"/>
  <path d="M${x + w} ${y} L${x + w + gw} ${y + h * 0.04} L${x + w + gw * 0.5} ${y + h * 0.16} Z" fill="${shade(o.color, -0.4)}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h * 0.07}" fill="#000" opacity=".06"/>
  ${o.pattern ? o.pattern(x, y, w, h) : ""}
  ${logo(brand, o.ink, x + w / 2, y + h * 0.56, w * 0.26, o.layout || "stack", o.sub)}`;
}

function tag(brand, x, y, w, h, rot, o) {
  return `<g transform="rotate(${rot} ${x + w / 2} ${y})">
    <path d="M${x + w / 2} ${y - 180} C${x + w * 0.2} ${y - 90} ${x + w * 0.9} ${y - 60} ${x + w / 2} ${y + h * 0.1}" fill="none" stroke="${o.string}" stroke-width="4"/>
    ${shadow(x + w / 2 + 20, y + h / 2 + 30, w * 0.5, h * 0.5, 0.3, "blur30")}
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.08}" fill="${o.color}"/>
    <circle cx="${x + w / 2}" cy="${y + h * 0.1}" r="${w * 0.06}" fill="${o.hole}"/>
    ${logo(brand, o.ink, x + w / 2, y + h * 0.5, w * 0.34, "stack", o.sub)}
    ${o.lines ? `<rect x="${x + w * 0.25}" y="${y + h * 0.82}" width="${w * 0.5}" height="5" rx="2.5" fill="${o.ink}" opacity=".35"/>` : ""}
  </g>`;
}

function card(x, y, w, h, rot, fill, content, sh = true) {
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
    ${sh ? `<rect x="${x + 14}" y="${y + 26}" width="${w}" height="${h}" rx="14" fill="#000" opacity=".32" filter="url(#blur18)"/>` : ""}
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#fff" opacity=".04"/>
    ${content}
  </g>`;
}
const textLines = (x, y, widths, c, gap = 22, anchorRight = true) =>
  widths.map((tw, i) => `<rect x="${anchorRight ? x - tw : x}" y="${y + i * gap}" width="${tw}" height="9" rx="4.5" fill="${c}" opacity="${i === 0 ? 0.9 : 0.45}"/>`).join("");

function phone(x, y, w, h, screen, rot = 0) {
  const r = w * 0.14, b = w * 0.045;
  const clip = id("ph");
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
    <defs><clipPath id="${clip}"><rect x="${x + b}" y="${y + b}" width="${w - 2 * b}" height="${h - 2 * b}" rx="${r - b}"/></clipPath></defs>
    <rect x="${x + 20}" y="${y + 40}" width="${w}" height="${h}" rx="${r}" fill="#000" opacity=".38" filter="url(#blur30)"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#14161f"/>
    <rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="${r - 2}" fill="none" stroke="#3a3f52" stroke-width="2"/>
    <g clip-path="url(#${clip})">${screen(x + b, y + b, w - 2 * b, h - 2 * b)}</g>
    <rect x="${x + w * 0.37}" y="${y + b + 12}" width="${w * 0.26}" height="${w * 0.07}" rx="${w * 0.035}" fill="#0b0c12"/>
  </g>`;
}

function appIcon(brand, cx, cy, s, c1, c2, ink = "#fff") {
  const g = id("ai");
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <rect x="${cx - s / 2 + s * 0.06}" y="${cy - s / 2 + s * 0.14}" width="${s}" height="${s}" rx="${s * 0.24}" fill="#000" opacity=".35" filter="url(#blur30)"/>
    <rect x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}" rx="${s * 0.24}" fill="url(#${g})"/>
    <rect x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s * 0.5}" rx="${s * 0.24}" fill="#fff" opacity=".08"/>
    ${glyph(brand.key, ink, cx - s * 0.32, cy - s * 0.32, s * 0.64)}`;
}

function pouch(brand, x, y, w, h, o) {
  const [g, gd] = cylGrad(o.color);
  const crimp = Array.from({ length: Math.floor(w / 10) }, (_, i) => `<rect x="${x + 6 + i * 10}" y="${y + 6}" width="4" height="${h * 0.05}" fill="#000" opacity=".18"/>`).join("");
  return `<defs>${gd}</defs>
  ${shadow(x + w / 2 + 14, y + h + 4, w * 0.6, 24, 0.42)}
  <path d="M${x} ${y} L${x + w} ${y} L${x + w + w * 0.03} ${y + h - 30} Q${x + w / 2} ${y + h + 18} ${x - w * 0.03} ${y + h - 30} Z" fill="url(#${g})"/>
  ${crimp}
  <rect x="${x}" y="${y + h * 0.08}" width="${w}" height="3" fill="#000" opacity=".2"/>
  <circle cx="${x + w / 2}" cy="${y + h * 0.18}" r="${w * 0.05}" fill="${shade(o.color, -0.35)}"/>
  <rect x="${x + w * 0.14}" y="${y + h * 0.32}" width="${w * 0.72}" height="${h * 0.46}" rx="${w * 0.04}" fill="${o.label}"/>
  ${logo(brand, o.ink, x + w / 2, y + h * 0.56, w * 0.24, "stack", o.sub)}`;
}

function bottle(brand, cx, by, w, h, o) {
  const [g, gd] = cylGrad(o.color);
  const [cg, cgd] = cylGrad(o.cap);
  const top = by - h;
  return `<defs>${gd}${cgd}</defs>
  ${shadow(cx + 12, by + 4, w * 0.62, 18, 0.4)}
  <rect x="${cx - w / 2}" y="${top + h * 0.22}" width="${w}" height="${h * 0.78}" rx="${w * 0.2}" fill="url(#${g})"/>
  <rect x="${cx - w * 0.2}" y="${top + h * 0.12}" width="${w * 0.4}" height="${h * 0.12}" fill="url(#${cg})"/>
  ${o.pump ? `<rect x="${cx - w * 0.07}" y="${top}" width="${w * 0.14}" height="${h * 0.13}" fill="url(#${cg})"/><rect x="${cx - w * 0.07}" y="${top}" width="${w * 0.42}" height="${h * 0.04}" rx="6" fill="url(#${cg})"/>` : `<rect x="${cx - w * 0.22}" y="${top + h * 0.02}" width="${w * 0.44}" height="${h * 0.12}" rx="8" fill="url(#${cg})"/>`}
  ${logo(brand, o.ink, cx, top + h * 0.6, w * 0.32, "stack")}
  <rect x="${cx - w * 0.36}" y="${top + h * 0.3}" width="${w * 0.07}" height="${h * 0.6}" rx="${w * 0.035}" fill="#fff" opacity=".25"/>`;
}

function notebook(brand, x, y, w, h, rot, o) {
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
    <rect x="${x + 18}" y="${y + 30}" width="${w}" height="${h}" rx="12" fill="#000" opacity=".35" filter="url(#blur18)"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${shade(o.color, 0.88)}"/>
    <rect x="${x}" y="${y}" width="${w - 8}" height="${h}" rx="12" fill="${o.color}"/>
    <rect x="${x}" y="${y}" width="${w * 0.07}" height="${h}" rx="6" fill="#000" opacity=".15"/>
    <rect x="${x + w * 0.86}" y="${y}" width="${w * 0.035}" height="${h}" fill="${o.band}"/>
    ${logo(brand, o.ink, x + w * 0.48, y + h * 0.5, w * 0.24, "stack", o.sub)}
  </g>`;
}

function paperBag(brand, x, y, w, h, o) {
  const zig = Array.from({ length: 12 }, (_, i) => `${x + (w / 12) * (i + 0.5)} ${y + (i % 2 ? 0 : 14)} L${x + (w / 12) * (i + 1)} ${y + (i % 2 ? 14 : 0)}`).join(" L");
  const [g, gd] = flatGrad(o.color);
  return `<defs>${gd}</defs>
  ${shadow(x + w / 2 + 10, y + h + 6, w * 0.6, 22, 0.4)}
  <path d="M${x} ${y + 14} L${zig} L${x + w} ${y + h} L${x} ${y + h} Z" fill="url(#${g})"/>
  <rect x="${x}" y="${y + h * 0.16}" width="${w}" height="3" fill="#000" opacity=".12"/>
  <rect x="${x + w * 0.5 - 2}" y="${y + 16}" width="4" height="${h - 16}" fill="#000" opacity=".05"/>
  ${o.window ? `<rect x="${x + w * 0.3}" y="${y + h * 0.66}" width="${w * 0.4}" height="${h * 0.22}" rx="${w * 0.2 * 0.5}" fill="${o.window}" opacity=".85"/>` : ""}
  ${logo(brand, o.ink, x + w / 2, y + h * 0.48, w * 0.28, "stack", o.sub)}`;
}

function dotPattern(c, op = 0.18, step = 34) {
  const p = id("pt");
  return `<defs><pattern id="${p}" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="${step / 2}" height="${step}" fill="${c}" opacity="${op}"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#${p})"/>`;
}

// Phone screens
function bookingScreen(brand, accent, dark = false) {
  return (x, y, w, h) => {
    const bg = dark ? "#10142a" : "#f5f6fb", ink = dark ? "#fff" : "#1b1e33";
    const slots = [0, 1, 2, 3].map((i) => {
      const sy = y + h * 0.52 + i * h * 0.095;
      const on = i === 1;
      return `<rect x="${x + w * 0.08}" y="${sy}" width="${w * 0.84}" height="${h * 0.075}" rx="${w * 0.04}" fill="${on ? accent : dark ? "#1c2140" : "#fff"}" ${on ? "" : `stroke="${dark ? "#2a3060" : "#e4e6f0"}"`}/>
      <rect x="${x + w * 0.52}" y="${sy + h * 0.03}" width="${w * 0.32}" height="${h * 0.016}" rx="4" fill="${on ? "#fff" : ink}" opacity="${on ? 1 : 0.6}"/>
      <rect x="${x + w * 0.14}" y="${sy + h * 0.03}" width="${w * 0.14}" height="${h * 0.016}" rx="4" fill="${on ? "#fff" : ink}" opacity=".35"/>`;
    }).join("");
    const days = [0, 1, 2, 3, 4].map((i) => `<rect x="${x + w * 0.08 + i * w * 0.172}" y="${y + h * 0.36}" width="${w * 0.14}" height="${h * 0.1}" rx="${w * 0.04}" fill="${i === 3 ? accent : dark ? "#1c2140" : "#fff"}" ${i === 3 ? "" : `stroke="${dark ? "#2a3060" : "#e4e6f0"}"`}/>`).join("");
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>
      ${glyph(brand.key, accent, x + w * 0.42, y + h * 0.08, w * 0.16)}
      <text x="${x + w / 2}" y="${y + h * 0.215}" text-anchor="middle" direction="rtl" font-family="Thmanyah Sans" font-weight="900" font-size="${w * 0.11}" fill="${ink}">${brand.name}</text>
      <text x="${x + w / 2}" y="${y + h * 0.27}" text-anchor="middle" direction="rtl" font-family="Thmanyah Sans" font-weight="500" font-size="${w * 0.05}" fill="${ink}" opacity=".55">احجز موعدك بثواني</text>
      ${days}${slots}
      <rect x="${x + w * 0.08}" y="${y + h * 0.9}" width="${w * 0.84}" height="${h * 0.065}" rx="${h * 0.032}" fill="${accent}"/>
      <text x="${x + w / 2}" y="${y + h * 0.943}" text-anchor="middle" direction="rtl" font-family="Thmanyah Sans" font-weight="700" font-size="${w * 0.05}" fill="#fff">تأكيد الموعد</text>`;
  };
}
function splashScreen(brand, c1, c2) {
  return (x, y, w, h) => {
    const g = id("sp");
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>
      ${logo(brand, "#fff", x + w / 2, y + h * 0.5, w * 0.3, "stack")}`;
  };
}

// ---------- brands ----------
const B = {
  rukn: { key: "rukn", name: "ركن" },
  nasj: { key: "nasj", name: "نسج" },
  madar: { key: "madar", name: "مدار" },
  sunbula: { key: "sunbula", name: "سنبلة" },
  lamsa: { key: "lamsa", name: "لمسة" },
  waraq: { key: "waraq", name: "ورق" },
  dar: { key: "dar", name: "دار القهوة" },
  basma: { key: "basma", name: "بسمة" },
};

const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${body}</svg>`;

// ---------- scenes ----------
const scenes = {
  // ركن — مقهى (purple / kraft / white)
  "rukn-1": () => svg(background("#6A62EA", "#4A42D6") +
    box(B.rukn, 250, 560, 470, 280, { color: "#C9A57A", ink: "#1a1a1a", stripes: true, depth: 90 }) +
    cup(B.rukn, 1060, 860, 560, { body: "#F2F2F6", sleeve: "#15151c", lid: "#D9D9E2", ink: "#fff" })),
  "rukn-2": () => svg(background("#2B2A3A", "#17161f") +
    `<rect x="0" y="0" width="${W}" height="720" fill="#4F46E5" opacity=".12"/>` +
    logo(B.rukn, "#ffffff", 800, 300, 150, "row") +
    cup(B.rukn, 560, 900, 400, { body: "#4F46E5", sleeve: "#F2F2F6", lid: "#2c2a3a", ink: "#15151c" }) +
    cup(B.rukn, 1040, 900, 470, { body: "#F2F2F6", sleeve: "#15151c", lid: "#D9D9E2", ink: "#fff" })),
  "rukn-3": () => svg(background("#C9A57A", "#a9865d") +
    card(300, 300, 520, 300, -8, "#15151c", logo(B.rukn, "#fff", 560, 460, 90, "stack", "مقهى الحارة")) +
    card(820, 380, 520, 300, 6, "#F2F2F6", `${glyph("rukn", "#4F46E5", 1210, 420, 70)}${textLines(1290, 560, [180, 240, 150], "#15151c")}`) +
    `<circle cx="1260" cy="250" r="110" fill="#4F46E5"/>${logo(B.rukn, "#fff", 1260, 268, 64, "stack")}`),

  // نسج — مشغولات يدوية (blue pattern / cream bag / navy tag)
  "nasj-1": () => svg(background("#3FA0E2", "#2A86CC", { pattern: dotPattern("#ffffff", 0.14, 30) }) +
    bag(B.nasj, 240, 360, 470, 520, { color: "#F4F1EA", handle: "#1E2340", ink: "#1E2340",
      pattern: (x, y, w) => Array.from({ length: 9 }, (_, i) => `<rect x="${x + w * 0.18 + i * w * 0.08}" y="${y + 440}" width="4" height="40" fill="#1E2340"/>`).join("") }) +
    tag(B.nasj, 960, 380, 280, 400, 6, { color: "#1E2340", hole: "#2A86CC", string: "#1E2340", ink: "#fff", sub: "مشغولات يدوية" })),
  "nasj-2": () => svg(background("#F4F1EA", "#e3ddd0") +
    `<rect x="0" y="0" width="${W}" height="${H}" fill="#2A86CC" opacity=".06"/>` +
    card(220, 320, 380, 380, -6, "#1E2340", logo(B.nasj, "#F4F1EA", 410, 520, 110, "stack")) +
    card(660, 260, 380, 380, 3, "#3FA0E2", logo(B.nasj, "#fff", 850, 460, 110, "glyph")) +
    card(1100, 340, 300, 420, 8, "#fff", `${logo(B.nasj, "#1E2340", 1250, 520, 80, "stack", "صُنع باليد")}${textLines(1330, 660, [160, 120], "#1E2340")}`)),

  // مدار — تطبيق مواعيد (navy / white phone / blue icon)
  "madar-1": () => svg(background("#2D3263", "#1c2046") +
    appIcon(B.madar, 520, 520, 260, "#5B6CF6", "#3443D9") +
    phone(860, 130, 380, 780, bookingScreen(B.madar, "#4655E8"), 0)),
  "madar-2": () => svg(background("#E9ECFB", "#cfd5f3", { floor: H }) +
    phone(200, 170, 340, 700, splashScreen(B.madar, "#5B6CF6", "#2F3CC8"), -8) +
    phone(630, 120, 340, 700, bookingScreen(B.madar, "#4655E8"), 0) +
    phone(1060, 170, 340, 700, bookingScreen(B.madar, "#5B6CF6", true), 8)),
  "madar-3": () => svg(background("#4655E8", "#2F3CC8", { floor: H }) +
    `<circle cx="800" cy="500" r="330" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/><circle cx="800" cy="500" r="430" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="2"/>` +
    appIcon(B.madar, 800, 450, 340, "#ffffff", "#e6e9ff", "#3443D9") +
    `<text x="800" y="790" text-anchor="middle" font-family="Thmanyah Sans" font-weight="900" font-size="72" fill="#fff">مدار</text>`),
  "madar-4": () => svg(background("#1c2046", "#121533") +
    card(260, 330, 520, 300, -6, "#4655E8", logo(B.madar, "#fff", 520, 490, 90, "stack", "مواعيدك بمدارها")) +
    card(820, 360, 520, 300, 5, "#ffffff", `${glyph("madar", "#4655E8", 1210, 400, 72)}${textLines(1290, 540, [200, 240, 130], "#1c2046")}`)),

  // سنبلة — مخبز (mustard / dark brown / cream)
  "sunbula-1": () => svg(background("#EDC160", "#D9A63C") +
    box(B.sunbula, 230, 500, 520, 340, { color: "#3A2A1C", ink: "#EDC160", depth: 100 }) +
    paperBag(B.sunbula, 960, 260, 330, 600, { color: "#F6F1E6", ink: "#3A2A1C", sub: "مخبز الحي" })),
  "sunbula-2": () => svg(background("#F6F1E6", "#e6dcc6") +
    paperBag(B.sunbula, 230, 330, 300, 540, { color: "#C9A57A", ink: "#3A2A1C", window: "#f6f1e6" }) +
    paperBag(B.sunbula, 650, 260, 300, 610, { color: "#3A2A1C", ink: "#EDC160", window: "#5a4634" }) +
    paperBag(B.sunbula, 1070, 330, 300, 540, { color: "#EDC160", ink: "#3A2A1C", window: "#f6f1e6" })),
  "sunbula-3": () => svg(background("#3A2A1C", "#26190f") +
    `<circle cx="520" cy="480" r="230" fill="#EDC160"/>${logo(B.sunbula, "#3A2A1C", 520, 500, 120, "stack", "مخبز الحي")}` +
    card(870, 300, 480, 280, 6, "#F6F1E6", `${glyph("sunbula", "#3A2A1C", 1240, 340, 64)}${textLines(1320, 470, [200, 150, 120], "#3A2A1C")}`) +
    card(900, 560, 480, 280, -4, "#EDC160", logo(B.sunbula, "#3A2A1C", 1140, 710, 70, "row"))),

  // لمسة — صالون تجميل (blush / rose)
  "lamsa-1": () => svg(background("#EFC3CA", "#DFA2AD") +
    bottle(B.lamsa, 520, 860, 220, 520, { color: "#F7EEEF", cap: "#B76E79", ink: "#7A3C48", pump: true }) +
    bottle(B.lamsa, 830, 860, 240, 420, { color: "#B76E79", cap: "#F7EEEF", ink: "#fff" }) +
    bottle(B.lamsa, 1120, 860, 190, 340, { color: "#7A3C48", cap: "#EFC3CA", ink: "#fff" })),
  "lamsa-2": () => svg(background("#7A3C48", "#5a2833") +
    card(260, 320, 520, 300, -7, "#F7EEEF", logo(B.lamsa, "#7A3C48", 520, 480, 90, "stack", "صالون وعناية")) +
    card(820, 370, 520, 300, 5, "#EFC3CA", `${glyph("lamsa", "#7A3C48", 1210, 410, 70)}${textLines(1290, 550, [190, 230, 140], "#7A3C48")}`) +
    `<circle cx="1260" cy="230" r="90" fill="#B76E79"/>${glyph("lamsa", "#fff", 1215, 185, 90)}`),

  // ورق — مكتبة وقرطاسية (sage / green / cream)
  "waraq-1": () => svg(background("#A9C8A8", "#8DB18C") +
    notebook(B.waraq, 260, 260, 400, 560, -6, { color: "#2F5D46", band: "#E9E2CF", ink: "#E9E2CF", sub: "مكتبة وقرطاسية" }) +
    notebook(B.waraq, 720, 240, 400, 560, 4, { color: "#E9E2CF", band: "#2F5D46", ink: "#2F5D46" }) +
    `<g transform="rotate(-28 1250 600)"><rect x="1180" y="560" width="300" height="28" rx="6" fill="#F2B84B"/><path d="M1480 560 L1520 574 L1480 588 Z" fill="#E9E2CF"/><rect x="1150" y="560" width="34" height="28" rx="6" fill="#E57A7A"/></g>`),
  "waraq-2": () => svg(background("#2F5D46", "#224735") +
    bag(B.waraq, 300, 360, 440, 500, { color: "#E9E2CF", handle: "#A9C8A8", ink: "#2F5D46", sub: "مكتبة وقرطاسية" }) +
    tag(B.waraq, 990, 360, 260, 380, -5, { color: "#A9C8A8", hole: "#2F5D46", string: "#E9E2CF", ink: "#2F5D46", lines: true })),
  "waraq-3": () => svg(background("#E9E2CF", "#d8cfb6") +
    logo(B.waraq, "#2F5D46", 800, 470, 220, "stack", "مكتبة وقرطاسية")),

  // دار القهوة — محمصة (terracotta / dark brown)
  "dar-1": () => svg(background("#D07549", "#B65C33") +
    pouch(B.dar, 330, 280, 400, 580, { color: "#3B2418", label: "#F3E6D6", ink: "#3B2418", sub: "محمصة مختصة" }) +
    cup(B.dar, 1060, 860, 440, { body: "#F3E6D6", sleeve: "#3B2418", lid: "#2a1a11", ink: "#F3E6D6" })),
  "dar-2": () => svg(background("#F3E6D6", "#e2cfb6") +
    pouch(B.dar, 200, 320, 340, 520, { color: "#3B2418", label: "#D07549", ink: "#fff", sub: "إثيوبي" }) +
    pouch(B.dar, 630, 260, 340, 580, { color: "#D07549", label: "#F3E6D6", ink: "#3B2418", sub: "كولومبي" }) +
    pouch(B.dar, 1060, 320, 340, 520, { color: "#6B8F71", label: "#F3E6D6", ink: "#3B2418", sub: "برازيلي" })),
  "dar-3": () => svg(background("#3B2418", "#24150d") +
    card(260, 320, 520, 300, -6, "#D07549", logo(B.dar, "#fff", 520, 480, 84, "stack", "محمصة مختصة")) +
    card(820, 360, 520, 300, 5, "#F3E6D6", `${glyph("dar", "#3B2418", 1210, 400, 70)}${textLines(1290, 540, [200, 230, 140], "#3B2418")}`) +
    `<circle cx="1280" cy="220" r="100" fill="#F3E6D6"/>${glyph("dar", "#D07549", 1225, 165, 110)}`),

  // بسمة — عيادة أسنان (mint / teal / white)
  "basma-1": () => svg(background("#7FD3CB", "#58BDB3") +
    card(240, 300, 540, 310, -6, "#ffffff", logo(B.basma, "#127C78", 510, 470, 96, "stack", "عيادة أسنان")) +
    card(800, 350, 540, 310, 5, "#127C78", `${glyph("basma", "#fff", 1200, 390, 76)}${textLines(1290, 540, [210, 240, 140], "#ffffff")}`)),
  "basma-2": () => svg(background("#127C78", "#0c5d5a") +
    phone(380, 130, 360, 760, splashScreen(B.basma, "#7FD3CB", "#3aa79d"), -6) +
    phone(860, 130, 360, 760, bookingScreen(B.basma, "#127C78"), 6)),
  "basma-3": () => svg(background("#EEF8F7", "#d6eeeb") +
    `<rect x="1150" y="0" width="16" height="220" fill="#9aa"/><rect x="1060" y="200" width="200" height="16" rx="8" fill="#9aa"/>` +
    shadow(1175, 520, 230, 230, 0.25, "blur30") +
    `<circle cx="1160" cy="470" r="230" fill="#127C78"/>${logo(B.basma, "#fff", 1160, 490, 110, "stack", "عيادة أسنان")}` +
    box(B.basma, 220, 480, 420, 360, { color: "#ffffff", ink: "#127C78", depth: 90, band: "#7FD3CB" })),
  "basma-4": () => svg(background("#7FD3CB", "#58BDB3") +
    bottle(B.basma, 560, 860, 220, 480, { color: "#ffffff", cap: "#127C78", ink: "#127C78" }) +
    box(B.basma, 780, 520, 500, 320, { color: "#127C78", ink: "#fff", depth: 90 })),
};

// ---------- portrait ----------
const portrait = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B53F0"/><stop offset="1" stop-color="#3B33C4"/></linearGradient>
    <radialGradient id="plt" cx=".3" cy=".2" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E8B48F"/><stop offset=".55" stop-color="#F0C29F"/><stop offset="1" stop-color="#D49E7A"/></linearGradient>
    <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2d3a"/><stop offset=".5" stop-color="#3a3e4f"/><stop offset="1" stop-color="#22252f"/></linearGradient>
    <filter id="pb"><feGaussianBlur stdDeviation="20"/></filter>
  </defs>
  <rect width="800" height="1000" fill="url(#pbg)"/>
  <circle cx="400" cy="430" r="300" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="2"/>
  <circle cx="400" cy="430" r="380" fill="none" stroke="#fff" stroke-opacity=".05" stroke-width="2"/>
  <rect width="800" height="1000" fill="url(#plt)"/>
  <ellipse cx="420" cy="900" rx="330" ry="80" fill="#000" opacity=".25" filter="url(#pb)"/>
  <!-- body -->
  <path d="M110 1000 C120 800 230 720 330 700 L470 700 C570 720 680 800 690 1000 Z" fill="url(#shirt)"/>
  <path d="M330 700 L400 800 L470 700" fill="#1b1d26"/>
  <path d="M345 700 L400 780 L455 700 L440 690 L400 745 L360 690 Z" fill="#f2f2f6"/>
  <!-- neck -->
  <path d="M345 600 L345 715 Q400 760 455 715 L455 600 Z" fill="#D49E7A"/>
  <!-- ears -->
  <ellipse cx="262" cy="450" rx="26" ry="44" fill="#E2AC87"/><ellipse cx="538" cy="450" rx="26" ry="44" fill="#D49E7A"/>
  <!-- head -->
  <path d="M270 400 C270 280 330 230 400 230 C470 230 530 280 530 400 L530 470 C530 580 470 650 400 650 C330 650 270 580 270 470 Z" fill="url(#skin)"/>
  <!-- beard -->
  <path d="M272 470 C280 560 330 652 400 652 C470 652 520 560 528 470 C515 520 495 545 470 552 C440 560 360 560 330 552 C305 545 285 520 272 470 Z" fill="#2b211c" opacity=".9"/>
  <path d="M360 560 Q400 590 440 560 Q400 575 360 560 Z" fill="#c9786a"/>
  <path d="M352 540 Q400 520 448 540 Q400 552 352 540 Z" fill="#2b211c"/>
  <!-- hair -->
  <path d="M262 420 C240 300 290 205 400 200 C520 196 570 290 540 420 C530 360 515 320 480 300 C430 320 350 320 300 300 C280 330 270 370 262 420 Z" fill="#231a16"/>
  <path d="M300 300 C340 250 440 240 500 290" fill="none" stroke="#3a2c25" stroke-width="10" stroke-linecap="round"/>
  <!-- brows / eyes / nose -->
  <path d="M315 395 Q345 380 375 392" stroke="#231a16" stroke-width="11" fill="none" stroke-linecap="round"/>
  <path d="M425 392 Q455 380 485 395" stroke="#231a16" stroke-width="11" fill="none" stroke-linecap="round"/>
  <ellipse cx="346" cy="430" rx="13" ry="10" fill="#231a16"/><ellipse cx="454" cy="430" rx="13" ry="10" fill="#231a16"/>
  <circle cx="350" cy="426" r="3.5" fill="#fff"/><circle cx="458" cy="426" r="3.5" fill="#fff"/>
  <path d="M400 440 Q390 490 384 500 Q400 510 416 500" stroke="#b9805f" stroke-width="6" fill="none" stroke-linecap="round"/>
</svg>`;

// ---------- render ----------
async function main() {
  const fontDir = join(here, ".fonts");
  const weights = { Regular: 400, Medium: 500, Bold: 700, Black: 900 };
  for (const w of Object.keys(weights)) {
    if (!existsSync(join(fontDir, `${w}.otf`))) throw new Error(`Missing font ${w}.otf in scripts/.fonts`);
  }
  const fontCss = Object.entries(weights)
    .map(([w, n]) => `@font-face{font-family:"Thmanyah Sans";src:url(data:font/otf;base64,${readFileSync(join(fontDir, `${w}.otf`)).toString("base64")});font-weight:${n};}`)
    .join("");

  mkdirSync(join(root, "public/works"), { recursive: true });
  mkdirSync(join(root, "public/brands"), { recursive: true });

  // Brand marks for the marquee (white, transparent).
  for (const [key] of Object.entries(GLYPHS)) {
    writeFileSync(join(root, "public/brands", `${key}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${GLYPHS[key]("#ffffff").replaceAll('stroke="#fff"', 'stroke="#4F46E5"').replaceAll('fill="#fff"', 'fill="#4F46E5"')}</svg>`);
  }

  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const shoot = async (markup, w, h, out) => {
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<html><head><style>${fontCss}html,body{margin:0;padding:0;background:#000}svg{display:block}</style></head><body>${markup}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: out, type: "jpeg", quality: 86 });
  };
  for (const [name, fn] of Object.entries(scenes)) {
    await shoot(fn(), W, H, join(root, "public/works", `${name}.jpg`));
    console.log("✓", name);
  }
  await shoot(portrait(), 800, 1000, join(root, "public", "ahmad.jpg"));
  console.log("✓ portrait");
  await browser.close();
}

main().catch((e) => { console.error(e); process.exit(1); });
