import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const inputPath = join(here, "POSTS.json");
const outputDir = join(here, "out");
const outputPath = join(outputDir, "POSTS.json");

const raw = readFileSync(inputPath, "utf8");
const data = JSON.parse(raw) as { posts: string[] };

if (!Array.isArray(data.posts) || data.posts.length === 0) {
  throw new Error("POSTS.json must contain a non-empty posts array");
}

const postUrlPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const url of data.posts) {
  if (typeof url !== "string" || !postUrlPattern.test(url)) {
    throw new Error(`Invalid X post URL: ${String(url)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, JSON.stringify({ posts: data.posts }, null, 2) + "\n", "utf8");
console.log(`Wrote ${data.posts.length} post URLs to ${outputPath}`);
