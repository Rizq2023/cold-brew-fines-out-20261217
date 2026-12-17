// Cold brew concentrate, written for a home brewer with a scale and a jar.
// The one trick that matters here: the dusty fines are sifted out before
// steeping, because those tiny particles over-extract and turn the cup
// bitter long before the coarse grounds are done.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "100g coarse coffee (breadcrumb size), fines sifted out, + 600g cold water (1:6) in a jar. Stir 10 sec, cover, steep 16h at 20C. Paper-filter, never squeeze; dilute 1:2 over ice.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || process.cwd();
}

function checkedRecipe(): string {
  // The gate wants 1-180 characters of real text, so guard the string
  // before it ever reaches disk: no blank recipe, no stray padding,
  // and nothing over the cap the judge brief promises.
  const text = recipe.trim();
  if (text.length === 0) throw new Error("recipe is empty");
  if (text !== recipe) throw new Error("recipe has stray whitespace");
  if (text.length > 180) throw new Error(`recipe is ${text.length} chars, cap is 180`);
  for (const needed of ["100g", "600g", "1:6", "16h", "1:2"]) {
    if (!text.includes(needed)) throw new Error(`recipe lost its ${needed} figure`);
  }
  return text;
}

function main(): void {
  const dir = outputDir();
  try {
    mkdirSync(dir, { recursive: true });
  } catch {
    // The grader hands us a writable /output; if mkdir complains the
    // directory already exists, writing into it is still fine.
  }
  const target = join(dir, "entry.txt");
  const text = checkedRecipe();
  writeFileSync(target, text, { encoding: "utf8", mode: 0o644 });
  // Read it back: a short write or a wrong directory should fail loudly
  // here, not silently in front of the judge.
  const written = readFileSync(target, "utf8");
  if (written !== text) throw new Error("entry.txt read-back does not match the recipe");
}

main();
