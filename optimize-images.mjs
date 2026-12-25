// Chalane ka tarika: terminal mein `node optimize-images.mjs`
// public/services ki saari photos chhoti aur halki ho jaati hain. Asli photos "originals" folder mein safe rehti hain.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const dir = "public/services";
const backup = "originals";
fs.mkdirSync(backup, { recursive: true });

for (const f of fs.readdirSync(dir)) {
  if (!/\.(jpe?g|png)$/i.test(f)) continue;
  const src = path.join(dir, f);
  const bak = path.join(backup, f);
  if (!fs.existsSync(bak)) fs.copyFileSync(src, bak); // pehli baar ki asli photo bachao
  const before = fs.statSync(bak).size;
  const out = await sharp(bak)
    .rotate()                                   // phone ki photo seedhi karo
    .resize({ width: 900, withoutEnlargement: true })
    .jpeg({ quality: 72, mozjpeg: true })
    .toBuffer();
  fs.writeFileSync(path.join(dir, f.replace(/\.(png|jpeg)$/i, ".jpg")), out);
  console.log(`${f}: ${(before / 1024).toFixed(0)} KB -> ${(out.length / 1024).toFixed(0)} KB`);
}
