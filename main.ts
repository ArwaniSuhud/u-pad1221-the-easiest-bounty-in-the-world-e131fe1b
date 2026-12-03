import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

// The easiest bounty in the world: exactly one word, 1-280 chars.
// petrichor: the smell of rain on dry earth.
const ENTRY = "petrichor";
const MAX_CHARS = 280;

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    fail(`entry is ${chars.length} characters, gate allows 1-${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0) fail("entry is blank");
  if (ENTRY.split(/\s+/).length !== 1) fail("entry must be exactly one word");
  if (/[^A-Za-z]/.test(ENTRY)) fail("entry must be one plain word");
  if (/[\u0000-\u001f]/.test(ENTRY)) fail("entry has a control character");
  if (ENTRY !== ENTRY.trim()) fail("entry has stray surrounding whitespace");

  const arg = process.argv[2];
  const outPath = arg
    ? arg.endsWith(".txt")
      ? resolve(arg)
      : join(resolve(arg), "entry.txt")
    : join(resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output"), "entry.txt");

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  chmodSync(outPath, 0o644);
}

main();
