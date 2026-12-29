import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const imageRoots = [
  path.resolve("public", "images"),
  path.resolve("public", "memesronke"),
  path.resolve("public", "roadd"),
];
const standaloneImages = [
  path.resolve("public", "roadm2.png"),
  path.resolve("public", "newpopup.jpeg"),
  path.resolve("public", "notices.jpeg"),
  path.resolve("public", "ret.jpeg"),
];
const sourceExtensions = new Set([".png", ".jpg", ".jpeg"]);
const maxDimension = 1920;

async function findImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const filePath = path.join(directory, entry.name);
    return entry.isDirectory() ? findImages(filePath) : [filePath];
  }));
  return files.flat();
}

const sources = (await Promise.all(imageRoots.map((root) => findImages(root))))
  .flat()
  .concat(standaloneImages)
  .filter((filePath) =>
    sourceExtensions.has(path.extname(filePath).toLowerCase()),
  );

async function optimizeImage(source) {
  const destination = `${source.slice(0, -path.extname(source).length)}.webp`;
  const sourceInfo = await stat(source);
  let destinationInfo;
  try {
    destinationInfo = await stat(destination);
  } catch (error) {
    if (!error || typeof error !== "object" || !("code" in error) || error.code !== "ENOENT") {
      throw error;
    }
  }
  if (destinationInfo && destinationInfo.mtimeMs >= sourceInfo.mtimeMs) return;

  await sharp(source)
    .rotate()
    .resize(maxDimension, maxDimension, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(destination);
}

let nextSource = 0;
const workerCount = Math.min(4, sources.length);
await Promise.all(Array.from({ length: workerCount }, async () => {
  while (nextSource < sources.length) {
    const source = sources[nextSource];
    nextSource += 1;
    await optimizeImage(source);
  }
}));

console.log(`Processed ${sources.length} image assets into WebP.`);
