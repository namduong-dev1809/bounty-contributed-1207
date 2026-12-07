import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

interface BountyManifest {
  bounties: unknown;
}

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath: string = join(botDir, "BOUNTY.json");
const targetPath: string = join(outputDir, "BOUNTY.json");

const raw: string = readFileSync(sourcePath, "utf8");
const parsed = JSON.parse(raw) as BountyManifest;

if (!Array.isArray(parsed.bounties) || parsed.bounties.length === 0) {
  throw new Error("BOUNTY.json must contain a non-empty bounties array");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
console.log(`Exported ${parsed.bounties.length} bounties to ${targetPath}`);
