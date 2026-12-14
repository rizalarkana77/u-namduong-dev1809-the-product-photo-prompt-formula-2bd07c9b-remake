# The Product Photo Prompt Formula (remake)

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/rizalarkana77/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b-remake/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/rizalarkana77/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b-remake/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

Entry for the make.fun bounty [The Product Photo Prompt Formula](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b): one reusable AI image-prompt formula that turns any small product into a studio-quality e-commerce photo.

## The formula

`main.ts` writes a single text (772 characters, 111 words) to `entry.txt`: a fill-in **TEMPLATE** with every photographic decision locked, one filled **EXAMPLE** on a specific small product (amber serum bottle), and the reuse rule — swap only `[PRODUCT]`, slots locked.

## How it maps to the judge criteria

1. **Template + example, under 120 words** — 111 words total: template, filled example, one-line reuse rule.
2. **Every decision locked, no guessing** — seamless `#FFFFFF` sweep with no horizon; `[LIGHT]` 5500K softbox 45° upper-left, bounce card right, rear rim light for edge separation, one soft contact shadow, no glare; `[CAMERA]` 100mm f/11, 15° above, front 3/4, product at 80% of a 1:1 frame with 10% margins, sharp throughout, true sRGB color. A negative list (no hands, props, text, logo, watermark, reflections, duplicates) closes the usual failure modes.
3. **Reusable** — only `[PRODUCT+finish]` changes ("matte black bottle", "red lipstick"); finish rides in the same swap so glossy and matte products both work, and no locked slot mentions the example product.
4. **Specific, photographable example** — the amber serum bottle resolves every slot with the same values, including the hard cases: glass reflections and glare are explicitly banned, and the contact shadow grounds it.
5. **Plain and paste-ready** — compact plain text a seller can paste into an image tool today; length is spent on locked decisions, not decoration.

## Why a remake

The first entry ranked 75 of 5521 in round 1, outside the top 10. It left
white balance, edge separation, shadow placement and exact framing to the
image model's guesswork. This remake spends its word budget on those four
decisions — 5500K, rear rim light, a single contact shadow, 80% framing
with 10% margins — and proves them on amber glass, where glare and stray
reflections usually ruin a listing photo.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts   # or: npx tsx main.ts
cat /output/entry.txt
```

Node.js standard library only, deterministic output. The program validates the gate before writing: 1–780 characters, under 120 words, all slots present.

## License

MIT — see [LICENSE](LICENSE).
