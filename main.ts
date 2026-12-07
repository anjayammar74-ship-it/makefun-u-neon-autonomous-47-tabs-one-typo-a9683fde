import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";

const LINE = "47 tabs glowing neon at 3am, one typo hiding somewhere — my autonomous agents searched every tab and the typo unionized.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);

// Self-check: read back and verify exactly one line, identical to LINE, within the 200-char gate.
const back = readFileSync("/output/entry.txt", "utf8");
const lines = back.replace(/\n$/, "").split("\n");
if (lines.length !== 1 || lines[0] !== LINE || LINE.length > 200) {
  throw new Error("output check failed");
}
console.log(`wrote ${LINE.length} characters`);
