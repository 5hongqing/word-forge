// WORD FORGE — entry point for make.fun harness (program/v1)
// Author: built with Muse for the "Build a Word Game People Want to Play" bounty.
// The scorer runs `node /bot/main.ts` in a sandbox with an empty /output.
// This script deterministically writes the game (index.html) into /output.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "game.html"), "utf-8");
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "index.html"), html);
console.log("WORD FORGE written to", join(outDir, "index.html"), html.length, "bytes");
