// Downloads the client's own photos (ids from design/concept.md) and the SVG logo into src/assets/.
// Photos are converted to WebP with sharp; astro:assets builds the srcset from these masters.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BASE = "https://res2.weblium.site/res/67374d65e94d939c09537fcd/";
const photos = {
  king: "6754095b67f24a0db2bee97c",
  angel: "67540d87e2bb897cb36d5690",
  wizard: "67541725e2bb897cb36d742f",
  blueking: "67541784715f6f9a8a082731",
  legionary: "6754226467f24a0db2bf3a96",
  elf: "67540d9567f24a0db2bef522",
  gnome: "6754173ce2bb897cb36d7487",
  communion: "67542d630ed0b39ccaca9807",
  snowwhite: "675743ad148bff65cb14c939",
  squirrel: "675426cecb9015b79a64cedc",
  pinkdress: "67542c3a715f6f9a8a08733f",
  blackdress: "67541765e2bb897cb36d7506",
  mask: "67542f1bcb9015b79a64e6d3",
  balloons: "6756aa96cb9015b79a6a5b62",
};
const root = path.resolve(import.meta.dirname, "..", "src", "assets");
await fs.mkdir(path.join(root, "photos"), { recursive: true });

for (const [name, id] of Object.entries(photos)) {
  const res = await fetch(`${BASE}${id}?nowebp`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const out = path.join(root, "photos", `${name}.webp`);
  const info = await sharp(buf).rotate().webp({ quality: 88 }).toFile(out);
  console.log(name, `${info.width}x${info.height}`, info.size);
}

const logo = await fetch(`${BASE}67529f863a846dd0659a250a`);
if (!logo.ok) throw new Error(`logo: HTTP ${logo.status}`);
await fs.writeFile(path.join(root, "logo.svg"), Buffer.from(await logo.arrayBuffer()));
console.log("logo.svg saved");
