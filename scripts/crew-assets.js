// The only character sources are the site's original portraits. Keep the views
// in public/geo/crew disposable and reproducible with node scripts/crew-assets.js.
const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");
const root = path.join(__dirname, "..", "public");
const output = path.join(root, "geo", "crew");

// Face centre and highest point of each portrait, in 800-high source units.
// The original uniform and hero poses are separate supplied drawings.
const portraits = {
  sophia_normal: [212, 115],
  james_hero: [223, 91],
  geo_normal: [215, 52],
  aaron_hero: [202, 75],
  matthew_normal: [213, 54],
  mia_normal: [216, 120],
  geo_hero: [217, 74],
  matthew_hero: [228, 91],
  james_normal: [225, 83],
  aaron_normal: [209, 58],
};

// Only the near-white paper connected to the outer border is transparent.
// Enclosed whites (eyes, lettering, badges) keep their original pixels.
// Interior gaps between arms and torso, in the anchored output coordinates.
const gaps = {
  sophia_normal: [
    [343, 265],
    [212, 257],
  ],
  mia_normal: [
    [322, 257],
    [215, 262],
  ],
  matthew_normal: [[371, 246]],
  aaron_normal: [
    [363, 256],
    [182, 249],
  ],
};

function paperMask(pixels, width, height, name, cx, top) {
  const queue = new Uint32Array(width * height);
  let count = 0;
  function visit(i) {
    const p = i * 4;
    if (pixels[p + 3] !== 255) return;
    const white = Math.min(pixels[p], pixels[p + 1], pixels[p + 2]);
    if (white < 150) return;
    pixels[p + 3] = Math.max(0, Math.round((254 * (232 - white)) / 82));
    queue[count++] = i;
  }
  for (let x = 0; x < width; x++) visit(x);
  for (const [x, y] of gaps[name] ?? []) {
    visit(2 * ((y + top - 5) * width + x - 270 + cx));
  }
  for (let i = 0; i < count; i++) {
    const at = queue[i];
    if (at % width > 0) visit(at - 1);
    if (at % width < width - 1) visit(at + 1);
    if (at >= width) visit(at - width);
    if (at + width < width * height) visit(at + width);
  }
}

async function render(name, [x, y]) {
  const file = path.join(root, "cartoons", name + ".jpg");
  const {
    data,
    info: { width, height },
  } = await sharp(file)
    .resize({ height: 1600 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  paperMask(data, width, height, name, x, y);
  // Use one scale for both axes, and keep the head at a fixed anchor.
  const padded = await sharp(data, { raw: { width, height, channels: 4 } })
    .extend({
      left: 540 - 2 * x,
      right: 540 + 2 * x - width,
      background: "transparent",
    })
    .png()
    .toBuffer();
  return sharp(padded)
    .extract({ left: 0, top: 2 * (y - 5), width: 1080, height: 1080 })
    .resize(540, 540)
    .webp({ lossless: true })
    .toBuffer();
}

async function run() {
  const check = process.argv.includes("--check");
  if (!check) await fs.mkdir(output, { recursive: true });
  for (const [name, anchor] of Object.entries(portraits)) {
    const target = path.join(output, name + ".webp");
    const image = await render(name, anchor);
    if (check) {
      const decode = (data) => sharp(data).ensureAlpha().raw().toBuffer();
      const expected = await decode(image);
      const existing = await decode(target);
      if (!expected.equals(existing))
        throw Error("Portrait mismatch for " + name);
    } else {
      await fs.writeFile(target, image);
    }
  }
  console.log(
    check
      ? "Original portrait comparison passed."
      : "Prepared original crew portraits.",
  );
}

run().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
