// Revision after running/checking the entry: v1 checked against spec — 1024 square, wordless, title 3 words, prompt has explicit no-text clause.
// Recheck this pass: image rendered 1024x1024 wordless and checked, title "The Midnight Taster" kept, prompt unchanged.
// Contest 8 (cat-bakery, image): cat secretly running a Christmas bakery at night; tiny apron/chef hat, paw on piping bag, warm storybook light, quiet visual comedy.
// Visual concepts (6):
//   C1 "The Midnight Taster" — orange tabby in tiny apron and chef hat, piping bag in one paw, half-eaten cookie in the other, one gap in the tray.
//   C2 "Paws on the Piping Bag" — grey shorthair squeezing icing with tongue out, flour on nose, cookies in neat rows.
//   C3 "Twelve Croissants, One Cat" — black cat in apron pulling a tray of pastries from a glowing oven, flour paw prints everywhere.
//   C4 "The Kneading Loaf" — white cat in chef hat kneading dough with all four paws, mice waiting at a tiny table.
//   C5 "The Gingerbread Understudy" — kitten decorating gingerbread cats that all look suspiciously like the baker.
//   C6 "The Night Shift Queue" — cat chef presenting star cookies to a line of tiny mice at a mouse-height counter.
// Pairwise ranking: C1>C2 (C2 is cute concentration only; C1 adds the readable gag that the baker is eating stock),
// C1>C3 (C3 is a nice action but no apron/hat gag or missing-cookie story), C1>C5 (C5 relies on a subtle likeness,
// C1 reads instantly), C2>C3, C5>C3, C3>C6, C6>C4.
// Winner beats 3 named losers: C2 "piping concentration" (no twist), C3 "croissant tray" (action without a
// punchline), C5 "gingerbread understudy" (needs a second look to get it).
// Beats: tiny white apron + lopsided chef hat, one paw on the piping bag, the other holding a half-eaten star
// cookie, icing on whiskers, one conspicuous crumbly gap in the neat tray, warm oven glow, snowy blue window,
// a mouse in a napkin bib as a quiet witness. No signage or lettering anywhere.
// TITLE: The Midnight Taster
// IMAGE PROMPT (render at 1024x1024, square):
// Square 1:1 storybook illustration, 1024x1024, wordless. A plump orange tabby cat secretly runs a tiny Christmas
// bakery at midnight, standing on a flour-dusted wooden table. The cat wears a miniature white apron tied around
// its belly and a slightly lopsided tall chef's hat, with flour on its nose and whiskers. One paw grips a piping
// bag, squeezing a white icing swirl onto a tray of star-shaped gingerbread cookies; the other paw holds a
// half-eaten cookie up to its mouth. One cookie is conspicuously missing from the neat rows, leaving a crumbly
// gap. The cat's eyes are wide and sly, caught mid-bite. Warm golden oven glow from a brick oven behind, a snowy
// window with deep blue night outside, a jar of sprinkles, a rolling pin, and a small mouse in the corner wearing
// a napkin bib. Cozy red, cream, and honey palette, soft storybook textures, clean centered composition, quiet
// visual comedy. No text, no letters, no numbers, no labels, no logos, no signage, no watermark.
// Packaging: image.jpg is rendered from the prompt and placed beside this file; this script only copies it to /output/entry.png.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("./image.jpg", import.meta.url));
const dst = "/output/entry.png";

const bytes = readFileSync(src);
mkdirSync("/output", { recursive: true });
writeFileSync(dst, bytes);

console.log(`title: The Midnight Taster`);
console.log(`copied ${bytes.length} bytes from image.jpg to ${dst}`);
