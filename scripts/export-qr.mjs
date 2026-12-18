// Exports the wedding QR (same look as src/components/WeddingQR.js with the Ganesh centre)
// as files for the printer / designer:
//   qr/tapan-rajvi-qr-print.svg|png  white background + quiet zone, ready to print
//   qr/tapan-rajvi-qr-plain.svg|png  transparent background, to place on other artwork
// Run: node scripts/export-qr.mjs
import fs from "node:fs";
import QRCode from "qrcode";
import sharp from "sharp";

const url = "https://tapanandrajvi.vercel.app"; // keep in step with siteUrl in src/data/wedding.js
const ganesh = "public/img/ganesh.webp";
const ink = "#4a0709";
const px = 3000; // PNG size: 3000 px is ~250 mm wide at 300 dpi, plenty for any print

const { width: gw, height: gh } = await sharp(ganesh).metadata();
const ganeshPng = (await sharp(ganesh).png().toBuffer()).toString("base64");

const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
const n = qr.modules.size;
const at = (x, y) => qr.modules.data[y * n + x] === 1;
const c = n / 2;
const sealR = n * 0.135;
const imgH = sealR * 2.5;
const imgW = (imgH * gw) / gh;
const clearX = imgW / 2 + 0.9;
const clearY = imgH / 2 + 0.9;
const inFinder = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
const inCentre = (x, y) => ((x + 0.5 - c) / clearX) ** 2 + ((y + 0.5 - c) / clearY) ** 2 < 1;

let dots = "";
for (let y = 0; y < n; y++)
  for (let x = 0; x < n; x++)
    if (at(x, y) && !inFinder(x, y) && !inCentre(x, y))
      dots += `<rect x="${x}" y="${y}" width="1.01" height="1.01" rx="0.3"/>`;

const eye = (x, y) =>
  `<g transform="translate(${x} ${y})"><rect x="0.5" y="0.5" width="6" height="6" rx="1.6" fill="none" stroke="${ink}" stroke-width="1"/>` +
  `<rect x="2" y="2" width="3" height="3" rx="0.9" fill="${ink}"/></g>`;

function svg({ background }) {
  const m = background ? 3 : 0; // quiet zone only on the print version: scanners need white around the code
  const size = n + m * 2;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${-m} ${-m} ${size} ${size}" width="${px}" height="${px}">` +
    (background ? `<rect x="${-m}" y="${-m}" width="${size}" height="${size}" fill="#ffffff"/>` : "") +
    `<g fill="${ink}">${dots}</g>${eye(0, 0)}${eye(n - 7, 0)}${eye(0, n - 7)}` +
    `<image xlink:href="data:image/png;base64,${ganeshPng}" x="${c - imgW / 2}" y="${c - imgH / 2}" width="${imgW}" height="${imgH}"/>` +
    `</svg>`
  );
}

fs.mkdirSync("qr", { recursive: true });
for (const [name, background] of [["print", true], ["plain", false]]) {
  const s = svg({ background });
  fs.writeFileSync(`qr/tapan-rajvi-qr-${name}.svg`, s);
  await sharp(Buffer.from(s)).png().withMetadata({ density: 300 }).toFile(`qr/tapan-rajvi-qr-${name}.png`);
  console.log(`qr/tapan-rajvi-qr-${name}.svg + .png`);
}
