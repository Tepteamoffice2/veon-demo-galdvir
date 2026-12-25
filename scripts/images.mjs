// Crops the client's source pictures to the frames of design/concept.md §8 and writes AVIF + WebP into public/img.
// Run once after a source or a crop changes: `npm run images`. The results are committed; the build does not need the sources.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("..", "design", "assets-src");
const OUT = path.resolve("public", "img");

/** [output name, source file, ratio w, ratio h, position x %, position y %, widths, AVIF quality] */
const HERO = [
  ["royal-town-1", "zhk-royal-town-1", 44, 50],
  ["boryslavska-20a", "vul-borislavska-20a-2", 30, 50],
  ["skelya", "vul-svobodi-309a-5", 60, 60],
  ["avtentyka", "ivano-frankivsk-s-krihivci-2", 42, 50],
  ["one-hill", "one-hill-6", 60, 50],
];
const CARDS = [
  ["boryslavska-9v", "vul-borislavska-9b-1", 60, 50],
  ["royal-town-1", "zhk-royal-town-5", 50, 50],
  ["boryslavska-20a", "vul-borislavska-20a-1", 70, 50],
  ["skelya", "vul-svobodi-309a-2", 55, 50],
  ["central-city-1", "central-city-mukachevo-4", 60, 50],
  ["royal-town-2", "zhitlovij-kvartal-royal-town-2-cherga-1", 45, 50],
  ["lumierra", "vul-roksolani-17a-5", 60, 50],
  ["avtentyka", "ivano-frankivsk-s-krihivci-2", 42, 50],
  ["towers", "vul-mikoli-lisenka-4-2", 50, 60],
  ["one-hill", "one-hill-6", 55, 50],
  ["central-city-2", "central-city-mukachevo-ii-cherga-1", 30, 50],
];
const FRAMES = [82, 76, 72, 66, 55, 46, 34, 9];

const jobs = [
  ...HERO.map(([n, f, x, y]) => [`hero-${n}`, f, 272, 372, x, y, [280, 560], 48]),
  ...HERO.map(([n, f, x, y]) => [`hero-sq-${n}`, f, 1, 1, x, y, [120, 180], 50]),
  ...CARDS.map(([n, f, x, y]) => [`card-${n}`, f, 322, 380, x, y, [120, 240, 340, 680], 48]),
  ...FRAMES.map((n) => [`skelya-${n}`, `PAGE-skelya-${n}`, 4, 5, 50, 50, [120, 180, 360, 540, 720, 1080], 48]),
  ["skelya-27", "PAGE-skelya-27", 4, 5, 50, 50, [360, 540, 720, 1080], 48],
  ["done-lvivskyi-dvoryk", "lvivskij-dvorik-1", 552, 440, 50, 50, [560, 1100], 48],
  ["done-nezalezhnosti-87", "vul-nezalezhnosti-87-1", 322, 440, 52, 50, [340, 680], 48],
  ["done-fortetsia", "zhk-truskavecka-fortecya-1", 438, 440, 62, 50, [440, 880], 48],
  ["done-lvivskyi-dvoryk-m", "lvivskij-dvorik-1", 3, 2, 50, 50, [360, 720, 1080], 48],
  ["done-nezalezhnosti-87-m", "vul-nezalezhnosti-87-1", 3, 2, 50, 40, [360, 720, 1080], 48],
  ["done-fortetsia-m", "zhk-truskavecka-fortecya-1", 3, 2, 50, 50, [360, 720, 1080], 48],
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const [name, file, rw, rh, px, py, widths, q] of jobs) {
  const src = path.join(SRC, `${file}.jpg`);
  const { width: W, height: H } = await sharp(src).metadata();
  const w = Math.min(W, Math.round((H * rw) / rh));
  const h = Math.min(H, Math.round((W * rh) / rw));
  const crop = { left: Math.round(((W - w) * px) / 100), top: Math.round(((H - h) * py) / 100), width: w, height: h };
  for (const out of widths) {
    const img = sharp(src).extract(crop).resize({ width: out, height: Math.round((out * rh) / rw), fit: "fill" });
    await img.clone().avif({ quality: q, effort: 5 }).toFile(path.join(OUT, `${name}-${out}.avif`));
    await img.clone().webp({ quality: 74, effort: 5 }).toFile(path.join(OUT, `${name}-${out}.webp`));
  }
}

const logo = fs.readFileSync(path.join(SRC, "logo.svg"), "utf8")
  .replaceAll('fill="#fff"', 'fill="#242428"')
  .replace("<svg ", '<svg viewBox="0 0 132 40" ');
fs.writeFileSync(path.resolve("public", "logo.svg"), logo);
const mark = logo.replace('viewBox="0 0 132 40"', 'viewBox="70 0 38 38"').replace('width="132" height="40"', 'width="96" height="96"');
await sharp(Buffer.from(mark)).resize(96, 96).flatten({ background: "#D4AD85" }).png().toFile(path.resolve("public", "favicon.png"));
console.log(`${fs.readdirSync(OUT).length} files in public/img`);
