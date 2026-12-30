#!/usr/bin/env node
/**
 * Genera la identidad visual de Ionic UI Lab:
 * - public/brand/{mark,logo,logo-light}.svg
 * - src/app/icon.svg, src/app/apple-icon.png
 * - public/icons/icon-{192,512}.png
 * - public/favicon.ico (16, 32, 48)
 * - public/og-image.png (1200×630)
 *
 * Uso: node scripts/generate-brand-assets.mjs
 * Requiere las fuentes locales de src/fonts (WOFF2) y los paquetes sharp + playwright.
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";
import { chromium } from "playwright";

const root = process.cwd();
const fontsDir = path.join(root, "src/fonts");
const publicDir = path.join(root, "public");
const appDir = path.join(root, "src/app");

const PALETTE = {
  cobalt: "#2447D8",
  ink: "#111A2B",
  inkDark: "#0A1120",
  cream: "#FFFDF8",
  paper: "#F7F4ED",
  orange: "#FF9162",
  orangeStrong: "#E8571B",
};

const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Ionic UI Lab">
  <rect width="64" height="64" rx="17" fill="${PALETTE.cobalt}"/>
  <path d="M17 40c3.5-13 13-21.5 27-22.5" fill="none" stroke="${PALETTE.cream}" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M29 45c4.5-8 11-12.5 19-13.5" fill="none" stroke="${PALETTE.cream}" stroke-width="5.5" stroke-linecap="round" opacity="0.55"/>
  <circle cx="45" cy="18" r="6.5" fill="${PALETTE.orange}"/>
</svg>
`;

function logoSvg({ light = false } = {}) {
  const text = light ? "#F1F5FC" : PALETTE.ink;
  const muted = light ? "#A8B6CD" : "#55627A";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 72" role="img" aria-label="Ionic UI Lab — Next.js + Ionic">
  <rect width="64" height="64" x="4" y="4" rx="17" fill="${PALETTE.cobalt}"/>
  <path d="M21 44c3.5-13 13-21.5 27-22.5" fill="none" stroke="${PALETTE.cream}" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M33 49c4.5-8 11-12.5 19-13.5" fill="none" stroke="${PALETTE.cream}" stroke-width="5.5" stroke-linecap="round" opacity="0.55"/>
  <circle cx="49" cy="22" r="6.5" fill="${PALETTE.orange}"/>
  <text x="84" y="34" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="25" font-weight="800" letter-spacing="-1" fill="${text}">Ionic UI Lab</text>
  <text x="84" y="51" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="600" letter-spacing="1.8" fill="${muted}">NEXT.JS + IONIC</text>
</svg>
`;
}

function writeFile(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
}

writeFile(path.join(publicDir, "brand/mark.svg"), markSvg);
writeFile(path.join(publicDir, "brand/logo.svg"), logoSvg());
writeFile(path.join(publicDir, "brand/logo-light.svg"), logoSvg({ light: true }));
writeFile(path.join(appDir, "icon.svg"), markSvg);

const pngIcon = async (size, output, options = {}) => {
  await sharp(Buffer.from(markSvg))
    .resize(size, size, { fit: "contain" })
    .png({ compressionLevel: 9 })
    .toFile(output);
  if (options.resize) return;
};

await pngIcon(192, path.join(publicDir, "icons/icon-192.png"));
await pngIcon(512, path.join(publicDir, "icons/icon-512.png"));
await pngIcon(180, path.join(appDir, "apple-icon.png"));

// favicon.ico con entradas PNG de 16, 32 y 48 px
const icoSizes = [16, 32, 48];
const icoPngs = await Promise.all(
  icoSizes.map((size) =>
    sharp(Buffer.from(markSvg)).resize(size, size, { fit: "contain" }).png().toBuffer(),
  ),
);
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
const entries = [];
let offset = 6 + icoSizes.length * 16;
icoSizes.forEach((size, index) => {
  const data = icoPngs[index];
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size === 256 ? 0 : size, 0);
  entry.writeUInt8(size === 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(data.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += data.length;
  entries.push(entry, data);
});
writeFile(path.join(publicDir, "favicon.ico"), Buffer.concat([header, ...entries]));

// OG 1200×630 con fuentes locales embebidas
const jakarta = fs
  .readFileSync(path.join(fontsDir, "plus-jakarta-sans-latin.woff2"))
  .toString("base64");
const mono = fs.readFileSync(path.join(fontsDir, "jetbrains-mono-latin.woff2")).toString("base64");

const ogHtml = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: "Jakarta"; src: url(data:font/woff2;base64,${jakarta}) format("woff2"); font-weight: 200 800; font-style: normal; }
  @font-face { font-family: "Mono"; src: url(data:font/woff2;base64,${mono}) format("woff2"); font-weight: 100 800; font-style: normal; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    font-family: "Jakarta", sans-serif;
    background: ${PALETTE.paper};
    color: ${PALETTE.ink};
    padding: 56px;
    position: relative;
    background-image: linear-gradient(to right, rgba(17,26,43,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,26,43,.06) 1px, transparent 1px);
    background-size: 44px 44px;
  }
  .orb { position: absolute; width: 520px; height: 520px; border-radius: 999px; right: -150px; top: -180px; background: radial-gradient(circle, rgba(36,71,216,.22), transparent 68%); }
  .frame { position: relative; z-index: 2; display: grid; grid-template-columns: 1.2fr .8fr; gap: 44px; height: 100%; align-items: center; }
  .brand { display: flex; align-items: center; gap: 14px; margin-bottom: 36px; }
  .mark { width: 52px; height: 52px; border-radius: 15px; background: ${PALETTE.cobalt}; display: grid; place-items: center; }
  .brand strong { font-size: 25px; font-weight: 800; letter-spacing: -0.04em; display: block; }
  .brand span { font-family: "Mono", monospace; font-size: 9px; font-weight: 600; letter-spacing: .16em; color: #536078; }
  .eyebrow { font-family: "Mono", monospace; font-size: 11px; font-weight: 600; letter-spacing: .15em; color: ${PALETTE.cobalt}; display: flex; align-items: center; gap: 9px; margin-bottom: 18px; }
  .eyebrow::before { content: ""; width: 24px; height: 3px; border-radius: 99px; background: ${PALETTE.orangeStrong}; }
  h1 { font-size: 69px; line-height: .97; font-weight: 800; letter-spacing: -0.055em; max-width: 610px; }
  h1 em { font-style: normal; color: ${PALETTE.cobalt}; }
  p.lead { margin-top: 22px; font-size: 18px; line-height: 1.55; color: #2B3850; max-width: 560px; }
  .chips { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 28px; }
  .chip { font-family: "Mono", monospace; font-size: 10px; font-weight: 600; padding: 8px 12px; border-radius: 999px; border: 1px solid #D8DEE8; background: ${PALETTE.cream}; color: #2B3850; }
  .chip.primary { background: #E6EAFF; border-color: transparent; color: #1B39B8; }
  .visual { position: relative; display: flex; justify-content: center; }
  .device { width: 292px; border-radius: 36px; padding: 10px; background: linear-gradient(160deg, #111A2B, #26344C); box-shadow: 0 38px 70px -30px rgba(10,17,32,.6); transform: rotate(-2deg); }
  .screen { border-radius: 27px; background: ${PALETTE.cream}; overflow: hidden; height: 468px; }
  .status { display: flex; justify-content: space-between; padding: 10px 18px 4px; font-family: "Mono", monospace; font-size: 9px; color: #F1F5FC; }
  .inner { padding: 12px 16px 16px; }
  .mini-label { font-family: "Mono", monospace; font-size: 8px; letter-spacing: .12em; text-transform: uppercase; color: #536078; }
  .mini-title { margin-top: 5px; font-size: 21px; font-weight: 800; letter-spacing: -0.04em; }
  .mini-copy { margin-top: 5px; font-size: 11px; line-height: 1.45; color: #536078; }
  .seg { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; background: #EFEAE0; border-radius: 11px; padding: 3px; margin-top: 12px; }
  .seg span { text-align: center; font-size: 9px; font-weight: 700; padding: 6px 0; border-radius: 8px; color: #536078; }
  .seg span.on { background: ${PALETTE.cream}; color: ${PALETTE.cobalt}; box-shadow: 0 1px 2px rgba(17,26,43,.12); }
  .progress { height: 6px; border-radius: 99px; background: #EFEAE0; margin-top: 14px; overflow: hidden; }
  .progress i { display: block; width: 62%; height: 100%; background: ${PALETTE.cobalt}; border-radius: 99px; }
  .row { display: flex; align-items: center; justify-content: space-between; padding: 9px 0; border-bottom: 1px solid #E7E0D3; font-size: 11px; font-weight: 600; color: #2B3850; }
  .dot { width: 16px; height: 16px; border-radius: 5px; border: 1.5px solid #B7C2D4; display: inline-block; vertical-align: middle; margin-right: 7px; }
  .dot.on { background: ${PALETTE.cobalt}; border-color: ${PALETTE.cobalt}; }
  .btn { margin-top: 13px; background: ${PALETTE.cobalt}; color: #fff; text-align: center; border-radius: 11px; padding: 10px; font-size: 11px; font-weight: 700; }
  .btn.ghost { background: transparent; color: ${PALETTE.cobalt}; border: 1px solid #B7C2D4; margin-top: 8px; }
  .float { position: absolute; left: -22px; bottom: 38px; background: ${PALETTE.cream}; border: 1px solid #D8DEE8; border-radius: 16px; padding: 11px 14px; box-shadow: 0 18px 34px -22px rgba(17,26,43,.4); font-size: 11px; font-weight: 700; display: flex; align-items: center; gap: 8px; }
  .float i { width: 22px; height: 22px; border-radius: 7px; background: #DDF1E8; color: #167A55; display: grid; place-items: center; font-style: normal; font-size: 12px; }
  .float.two { left: auto; right: -8px; bottom: auto; top: 24px; background: #FFFDF8; }
  .accent { position: absolute; width: 96px; height: 96px; border-radius: 26px; background: rgba(232,87,27,.16); left: 4px; bottom: 6px; transform: rotate(12deg); }
</style>
</head>
<body>
  <div class="orb"></div>
  <div class="accent"></div>
  <div class="frame">
    <div>
      <div class="brand">
        <div class="mark">
          <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M17 40c3.5-13 13-21.5 27-22.5" fill="none" stroke="#FFFDF8" stroke-width="5.5" stroke-linecap="round"/>
            <path d="M29 45c4.5-8 11-12.5 19-13.5" fill="none" stroke="#FFFDF8" stroke-width="5.5" stroke-linecap="round" opacity=".55"/>
            <circle cx="45" cy="18" r="6.5" fill="#FF9162"/>
          </svg>
        </div>
        <div><strong>Ionic UI Lab</strong><span>NEXT.JS + IONIC</span></div>
      </div>
      <div class="eyebrow">NEXT.JS 16 · IONIC 9 · TYPESCRIPT</div>
      <h1>Interfaz táctil, <em>base sólida.</em></h1>
      <p class="lead">Componentes vivos, recetas interactivas, laboratorio de tema y una guía real de integración con SSR.</p>
      <div class="chips">
        <span class="chip primary">25+ componentes</span>
        <span class="chip">4 paletas</span>
        <span class="chip">SSR hidratado</span>
        <span class="chip">0 peticiones externas</span>
      </div>
    </div>
    <div class="visual">
      <div class="device">
        <div class="status"><span>9:41</span><span>● ● ●</span></div>
        <div class="screen">
          <div class="inner">
            <div class="mini-label">Demo viva</div>
            <div class="mini-title">Tu maleta, lista.</div>
            <div class="seg"><span class="on">Hoy</span><span>Ruta</span><span>Ajustes</span></div>
            <div class="mini-copy" style="margin-top:12px">Empacado · 3 de 5</div>
            <div class="progress"><i></i></div>
            <div style="margin-top:8px">
              <div class="row"><span><i class="dot on"></i>Pasaporte digital</span><span style="font-family:Mono,monospace;font-size:8px;color:#536078">Listo</span></div>
              <div class="row"><span><i class="dot on"></i>Cargador universal</span><span style="font-family:Mono,monospace;font-size:8px;color:#536078">Listo</span></div>
              <div class="row"><span><i class="dot"></i>Chaqueta ligera</span><span style="font-family:Mono,monospace;font-size:8px;color:#536078">Pendiente</span></div>
            </div>
            <div class="btn">Ver resumen</div>
            <div class="btn ghost">Guardar ruta</div>
          </div>
        </div>
      </div>
      <div class="float"><i>✓</i> SSR hidratado sin errores</div>
      <div class="float two">Ionic 9.1 · React 19.3</div>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.setContent(ogHtml, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(publicDir, "og-image.png"), type: "png" });
await browser.close();

// Optimizar el OG con sharp (PNG palette, 1200×630)
const ogPath = path.join(publicDir, "og-image.png");
const tmpOg = `${ogPath}.tmp.png`;
await sharp(ogPath).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(tmpOg);
fs.renameSync(tmpOg, ogPath);

console.log("Activos de marca generados:");
for (const file of [
  "public/brand/mark.svg",
  "public/brand/logo.svg",
  "public/brand/logo-light.svg",
  "src/app/icon.svg",
  "src/app/apple-icon.png",
  "public/icons/icon-192.png",
  "public/icons/icon-512.png",
  "public/favicon.ico",
  "public/og-image.png",
]) {
  const size = fs.statSync(path.join(root, file)).size;
  console.log(`  ${file} · ${(size / 1024).toFixed(1)} KB`);
}
