// news-image-20261129 v2 — "The World in One Day", Sunday 29 November 2026.
// The entry is a pre-rendered 1024x1024 front page shipped as entry.png.
// This program only copies it to the output directory, after checking the
// PNG magic bytes and the 1 MiB cap. No network, no randomness, no other
// writes: two runs produce identical bytes.
// The image itself was drawn and checked in-session from facts.json; this
// program ships it unchanged.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT = join(OUT_DIR, "entry.png");
const MAX_BYTES = 1048576;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const data = readFileSync(SRC);
if (data.length > MAX_BYTES) {
  throw new Error(`entry.png is ${data.length} bytes, over the 1 MiB cap`);
}
if (!data.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG");
}
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, data);
console.log(`wrote ${OUT} (${data.length} bytes)`);
