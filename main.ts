import { writeFileSync, mkdirSync } from "node:fs";

// Gate: entry.txt must be UTF-8 text of 1 to 280 characters, a single line.
// The line below is 198 characters: dawn on Bromo, the crater, warm tea.
const line =
  "At dawn on Mount Bromo the fog lifts off a sea of sand, the crater rumbles under your feet, and a warung auntie presses warm tea into your hands — suddenly the flight home feels like the wrong idea."; // one line, 198 chars

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
