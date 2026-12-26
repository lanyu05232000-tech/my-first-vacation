// Revised v3: $6 drugstore umbrella + 200 drizzles without a day off,
// so the bus-stop gust becomes its first vacation. Shameless, specific,
// almost reasonable; punchline lands on "flipped".
import { mkdirSync, writeFileSync } from "node:fs";
const CHAR_CAP = 200;
const entry =
  "Look, I'm a $6 drugstore umbrella: after 200 drizzles without a day off, that bus-stop gust was my first vacation, and I flipped.";
function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  if (line.includes("\n")) throw new Error("entry must stay on a single line");
}
assertWithinCap(entry, CHAR_CAP);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
