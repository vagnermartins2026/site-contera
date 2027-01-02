// gerar-imagens.mjs — gera og.png (1200×630: logo oficial + frase da marca, tudo dentro do quadrado central de 630 px,
// que é o recorte do WhatsApp em tela pequena), ícones e favicon.
// Precisa do Playwright (já instalado no ambiente do Claude). Rode de novo se a marca ou a cor mudar.
// Uso: node site/ferramentas/gerar-imagens.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { CORES, MARCA } from "../marca.config.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const PUB = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const mono = readFileSync(join(PUB, "marca", "monograma.svg"), "utf8");
const monoUri = "data:image/svg+xml;base64," + Buffer.from(mono).toString("base64");

// favicon.svg = monograma em quadrado Obsidian (legível em aba clara e escura)
const favSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${CORES.obsidian}"/><g transform="translate(15.2 10.5) scale(0.0512)"><path d="M0 0H656V110H110V730H656V840H0Z" fill="#4F46E5"/><path d="M336 268L336 377L412 377L495 419.5L412 462L336 462L336 571L413 571L638 419.5L413 268Z" fill="#4F46E5"/></g></svg>`;
writeFileSync(join(PUB, "favicon.svg"), favSvg);
const favUri = "data:image/svg+xml;base64," + Buffer.from(favSvg).toString("base64");

// Logo OFICIAL (arquivo de site/public/marca, nunca recriada com texto) e a frase da marca em Geist, da config.
const logoUri = "data:image/svg+xml;base64," + readFileSync(join(PUB, "marca", "contera-escuro.svg")).toString("base64");
const geistUri = "data:font/woff2;base64," + readFileSync(join(PUB, "fonts", "Geist-SemiBold.woff2")).toString("base64");
const [frase1, ...resto] = MARCA.tagline.split(" para ");
const og = `<html><head><style>@font-face{font-family:G;src:url(${geistUri}) format("woff2");font-weight:600}</style></head><body style="margin:0"><div style="width:1200px;height:630px;background:${CORES.obsidian};position:relative;overflow:hidden">
<div style="position:absolute;inset:0;opacity:.55;background-image:linear-gradient(#233043 1px,transparent 1px),linear-gradient(90deg,#233043 1px,transparent 1px);background-size:56px 56px"></div>
<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:560px;text-align:center">
<img src="${logoUri}" style="width:520px;display:block;margin:0 auto">
<p style="margin:34px 0 0;font:600 38px/1.25 G;letter-spacing:-0.01em;color:${CORES.frost}">${frase1}<br><span style="color:${CORES.voltageClaro}">para ${resto.join(" para ")}</span></p>
</div>
</div></body></html>`;

const icone = (px) => `<html><body style="margin:0;background:transparent"><img src="${favUri}" style="width:${px}px;height:${px}px;display:block"></body></html>`;

const browser = await chromium.launch();
async function foto(html, w, h, arquivo, transparente = false) {
  const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await p.setContent(html);
  await p.waitForTimeout(150);
  const buf = await p.screenshot({ type: "png", omitBackground: transparente });
  await p.close();
  if (arquivo) writeFileSync(join(PUB, arquivo), buf);
  return buf;
}
await foto(og, 1200, 630, "og.png");
await foto(icone(512), 512, 512, "icone-512.png", true);
await foto(icone(192), 192, 192, "icone-192.png", true);
await foto(icone(180), 180, 180, "apple-touch-icon.png", true);
const png48 = await foto(icone(48), 48, 48, null, true);
await browser.close();

// favicon.ico com o PNG 48×48 embutido (formato ICO aceita PNG)
const cab = Buffer.alloc(22);
cab.writeUInt16LE(0, 0); cab.writeUInt16LE(1, 2); cab.writeUInt16LE(1, 4);
cab.writeUInt8(48, 6); cab.writeUInt8(48, 7); cab.writeUInt8(0, 8); cab.writeUInt8(0, 9);
cab.writeUInt16LE(1, 10); cab.writeUInt16LE(32, 12); cab.writeUInt32LE(png48.length, 14); cab.writeUInt32LE(22, 18);
writeFileSync(join(PUB, "favicon.ico"), Buffer.concat([cab, png48]));
console.log("imagens geradas em site/public: og.png, icone-512.png, icone-192.png, apple-touch-icon.png, favicon.ico, favicon.svg");
