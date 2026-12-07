// 47 Tabs, One Typo — make.fun entry (program/v1, no network, deterministic).
// Writes a single line to /output/entry.txt (falls back to ./output/entry.txt
// only if /output is not writable, e.g. local testing outside the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Tab 1 said the typo was in the CSS, tab 12 blamed a font, tab 31 blamed a ghost, and by tab 47 I had opened a support group for letters that may not exist.";

function outDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outDir();
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
