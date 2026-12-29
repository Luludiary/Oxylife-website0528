import path from "node:path";
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const project = process.cwd();
const require = createRequire(path.join(project, "package.json"));
const sharp = require("sharp");
const publicDir = path.join(project, "public");
const imageDir = path.join(publicDir, "images");
const outputDir = path.join(publicDir, "image-variants");
const widths = [192, 480, 1152];

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = await Promise.all(entries.map(entry => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : fullPath;
  }));
  return paths.flat();
}

const appFiles = (await listFiles(path.join(project, "app"))).filter(file => /\.[cm]?[jt]sx?$/.test(file));
const sourceCode = (await Promise.all(appFiles.map(file => readFile(file, "utf8")))).join("\n");
const images = (await listFiles(imageDir)).filter(file => /\.(png|jpe?g|webp|avif)$/i.test(file));
const variants = {};
let nextImage = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (nextImage < images.length) {
    const file = images[nextImage++];
    const relative = path.relative(imageDir, file).split(path.sep).join("/");
    // Include shared assets whose filenames are assembled at runtime.
    if (!sourceCode.includes(path.basename(file)) && !/^(coffee-programs|lids|products\/lunch-boxes)\//.test(relative)) continue;
    const { size } = await stat(file);
    if (size < 72 * 1024) continue;

    const image = sharp(file);
    const { width, pageHeight, orientation, height, pages } = await image.metadata();
    if (!width || pages > 1 || pageHeight) continue;
    const imageWidth = orientation >= 5 && orientation <= 8 ? height : width;
    const generated = [];
    for (const width of new Set(widths.map(target => Math.min(target, imageWidth)))) {
      const asset = await image.clone().rotate().resize({ width, withoutEnlargement: true })
        .webp({ quality: 87, alphaQuality: 100 }).toBuffer();
      if (asset.length >= size) continue;
      const destination = path.join(outputDir, String(width), relative + ".webp");
      await mkdir(path.dirname(destination), { recursive: true });
      await writeFile(destination, asset);
      generated.push(width);
    }
    if (generated.length) variants["/images/" + relative] = generated;
  }
}));

const manifest = Object.fromEntries(Object.entries(variants).sort(([a], [b]) => a.localeCompare(b, "en")));
await writeFile(path.join(project, "static-image-variants.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("Generated variants for", Object.keys(manifest).length, "images");
