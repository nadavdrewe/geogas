// Generate lightweight cover backgrounds only. The reader always uses the
// original panels, and the separate character portraits never get re-encoded.
const path = require("node:path");
const fs = require("node:fs/promises");
const sharp = require("sharp");
const dir = path.join(__dirname, "..", "public", "geo", "comics");

async function generate() {
  await fs.mkdir(path.join(dir, "covers"), { recursive: true });
  for (const name of [
    "garden-1",
    "duck-1",
    "freeze-1",
    "match-1",
    "midnight-1",
    "call-2",
  ]) {
    const file = name + ".webp";
    await sharp(path.join(dir, file))
      .resize(600)
      .webp({ quality: 82, effort: 6 })
      .toFile(path.join(dir, "covers", file));
  }
}

generate().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
