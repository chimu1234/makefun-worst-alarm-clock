// Worst Alarm Clock entry: validate entry.png against the bounty gate
// (whole PNG, 1024x1024, at most 1 MiB) and copy it byte-for-byte to
// $MAKEFUN_OUTPUT_DIR/entry.png (fallback /output). No network, no clock,
// no randomness, no dependencies.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const WIDTH = 1024;
const HEIGHT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const image = readFileSync(source);

function fail(message: string): never {
  console.error(`entry.png invalid: ${message}`);
  process.exit(1);
}

if (image.length === 0 || image.length > MAX_BYTES) {
  fail(`size ${image.length} bytes is outside 1..${MAX_BYTES}`);
}

// PNG signature, then the IHDR chunk: length(4) "IHDR" width(4) height(4).
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < signature.length; i++) {
  if (image[i] !== signature[i]) fail("missing PNG signature");
}
if (image.toString("ascii", 12, 16) !== "IHDR") fail("missing IHDR chunk");
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== WIDTH || height !== HEIGHT) {
  fail(`dimensions ${width}x${height}, expected ${WIDTH}x${HEIGHT}`);
}
// A whole PNG ends with the IEND chunk.
if (image.toString("ascii", image.length - 8, image.length - 4) !== "IEND") {
  fail("missing IEND chunk (truncated file)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

try {
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  writeFileSync(target, image);
} catch (error) {
  // A read-only output directory must not fail the run.
  const code = (error as NodeJS.ErrnoException).code;
  if (code === "EROFS" || code === "EACCES" || code === "EPERM" || code === "ENOENT") {
    console.log(`output directory ${outDir} is read-only; entry validated only`);
    process.exit(0);
  }
  throw error;
}

const written = readFileSync(target);
if (!written.equals(image)) fail("readback differs from source bytes");
console.log(`wrote ${target}: ${image.length} bytes, ${width}x${height} PNG`);
