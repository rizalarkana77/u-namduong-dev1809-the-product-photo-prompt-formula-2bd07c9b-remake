// The Product Photo Prompt Formula (remake) — make.fun entry.
// Writes one reusable AI image-prompt formula (template + filled example,
// under 120 words) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node.js standard library only; fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "TEMPLATE: Photorealistic hero photo of [PRODUCT+finish], centered, seamless #FFFFFF sweep, no horizon. [LIGHT: 5500K softbox 45° upper-left, bounce card right, rear rim light, soft contact shadow, no glare]. [CAMERA: 100mm f/11, 15° above, front 3/4, 80% of 1:1 frame, 10% margins, sharp throughout, true sRGB color]. No hands, props, text, logo, watermark, reflections, duplicates.",
  "EXAMPLE: Photorealistic hero photo of amber serum bottle, centered, seamless #FFFFFF sweep, no horizon. 5500K softbox 45° upper-left, bounce card right, rear rim light, contact shadow, no glare. 100mm f/11, 15° above, front 3/4, 80% of 1:1 frame, 10% margins, sharp throughout, sRGB color. No hands, props, text, logo, watermark, reflections, duplicates.",
  "Swap only [PRODUCT]; slots locked.",
].join("\n");

// Remake notes: this version locks the decisions the first entry left loose —
// 5500K white balance, a rear rim light so pale products keep their edges,
// one contact shadow to ground the object, and explicit 80% framing with
// 10% margins instead of a vague fill fraction. The example deliberately
// uses amber glass, the hardest case for glare and reflections.
//
// Gate validation: 1-780 characters, non-whitespace, under 120 words,
// every photographic slot locked in the template.
const chars = [...entry].length;
const words = entry.trim().split(/\s+/).length;
if (chars < 1 || chars > 780) throw new Error(`entry length ${chars} outside 1-780`);
if (words >= 120) throw new Error(`entry has ${words} words, must be under 120`);
for (const slot of ["[PRODUCT+finish]", "[LIGHT:", "[CAMERA:", "EXAMPLE:"]) {
  if (!entry.includes(slot)) throw new Error(`missing required slot ${slot}`);
}
// Negative constraints must survive in both template and example.
if (entry.split("No hands, props, text, logo, watermark, reflections, duplicates.").length !== 3) {
  throw new Error("negative constraints missing from template or example");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars, ${words} words)`);
