// The Alarm Clock's Funniest Excuse — make.fun micro entry.
// Writes one line, spoken by the alarm clock itself, to entry.txt.
// The 9-minute snooze chain (7:00 -> 7:09 -> 7:18) is the clock's alibi;
// the punchline files the owner away like a clerk.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The 7:00 alarm rang. The 7:09 one too. By 7:18 I had filed you under 'voluntarily asleep.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
