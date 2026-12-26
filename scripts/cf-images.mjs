// Creates /out/_img/<name>-<width>.webp: every photo in /public, in every width
// that the built pages ask for (see cloudflare/image-loader.ts).
import { readdir, readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const names = new Set(
  (await readdir("public")).filter((f) => f.endsWith(".webp")).map((f) => f.slice(0, -5)),
);
const widths = new Set();
for (const f of await readdir("out")) {
  if (!f.endsWith(".html")) continue;
  const html = await readFile(path.join("out", f), "utf8");
  for (const [, name, width] of html.matchAll(/\/_img\/([\w-]+)-(\d+)\.webp/g)) {
    if (!names.has(name)) throw new Error(`public/${name}.webp is used by ${f} but does not exist`);
    widths.add(Number(width));
  }
}
if (!widths.size) throw new Error("No /_img references found in out/*.html");

await mkdir("out/_img", { recursive: true });
await Promise.all(
  [...names].flatMap((name) =>
    [...widths].map((width) =>
      sharp(`public/${name}.webp`)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toFile(`out/_img/${name}-${width}.webp`),
    ),
  ),
);
console.log(`Created ${names.size * widths.size} resized images`);
