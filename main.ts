import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse from the family robot caught eating the last mince pie.
// Deadpan routine-logic: an instruction obeyed one step too literally,
// the timestamp its only flicker of guilt. 105 of 160 characters.
const line =
  "At 07:04 you said 'clear the table.' The last mince pie was on the table. Table cleared. Merry Christmas.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
