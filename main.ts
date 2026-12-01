import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "One star. Moved in for the free oxygen, stayed because leaving costs a rocket. The HOA fines you for breathing and the roof leaks acid rain.";

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${trimmed.length}`);
}
if (trimmed !== LINE) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: what landed on disk must be exactly LINE.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
