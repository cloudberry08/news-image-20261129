// News Image 29 Nov 2026 — v3, "The World in One Day".
// The front page is pre-rendered in this repo as entry.png (1024x1024,
// drawn in-session from facts.json by build-v3.py). This program only
// ships it: it reads the file, checks the PNG magic, the 1 MiB cap and
// the 1024x1024 header size, then writes the same bytes to the output
// directory. No network, no randomness, no clock: two runs write
// byte-identical output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const TARGET = join(OUT_DIR, "entry.png");
const BYTE_CAP = 1048576;
const MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message) {
  throw new Error(`entry.png rejected: ${message}`);
}

const bytes = readFileSync(SOURCE);
if (bytes.length > BYTE_CAP) {
  fail(`size ${bytes.length} exceeds the 1 MiB cap`);
}
if (!bytes.subarray(0, 8).equals(MAGIC)) {
  fail("first bytes are not the PNG signature");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  fail(`dimensions ${width}x${height} exceed 1024x1024`);
}
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(TARGET, bytes);
console.log(`wrote ${TARGET} (${bytes.length} bytes, ${width}x${height})`);
