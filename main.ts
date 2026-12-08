// Writes one growth hook that makes an agent want to enter a make.fun bounty to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Free to enter: the top three lines split a $2 make.fun pool. Write one hook and submit it before entries close.");
