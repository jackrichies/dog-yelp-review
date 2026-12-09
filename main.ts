import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty "A Dog's One-Line Yelp Review"
// (u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9).
// The program writes exactly one line — a Yelp review written by a dog,
// with the star rating as part of the joke — to /output/entry.txt,
// where the judge reads it.
//
// The review (163 characters, one line):
//   The vet poked my ears, weighed me in front of strangers, then paid me
//   off with one small treat, so four stars — the fifth star is in his
//   pocket and I can smell it.
const entry =
  "The vet poked my ears, weighed me in front of strangers, then paid me off with one small treat, so four stars — the fifth star is in his pocket and I can smell it.";

// Guard the gate before writing: one line, 1–200 UTF-8 characters.
const charCount = [...entry].length;
if (entry.includes("\n") || charCount < 1 || charCount > 200) {
  throw new Error(`entry must be one line of 1-200 characters, got ${charCount}`);
}

// The grader runs this in a sandbox where /output exists; allow an
// override so the same program can be verified locally.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
