import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = [
  "1.STYLE:Portra 160 medium-format photo; fine grain, real pores, matte, no airbrush; 55% slate #23383D, 30% sand #C4A57B, 15% rust #9E4A32.",
  "2.LIGHT:45° left soft key (+25°,4400K), 6200K fill (3:1 contrast), 140° R-rear rim (5500K), matte blacks.",
  "3.TEMPLATE:[1]+[2]+{CHAR}+{CAMERA=80mm f/2.8 chest}+{POSE=3/4 L, hands out}+{WARDROBE=sand linen}+{SCENE=stone arch}. Fix 1-2; swap {CHAR} or slots.",
  "4.CHAR=Nadia Okafor:diamond face, tapered chin; 1.1-gap almond amber eyes; arched dense brows; straight rounded-tip nose; full lips, L-dimple; espresso skin, pores, R-temple 3mm mole; low round hairline, coiled buzz.",
  "5.SCENES(Nadia;[3]):",
  "A)50mm waist|front, shears|sand linen|glasshouse",
  "B)80mm chest|3/4 R, book|slate coat|oak library",
  "C)80mm bust|3/4 L, rail|rust knit|dusk roof",
  "6.QA(P/F):Eyes:almond 1.1-gap/drift; Hands:5 digits/fused; Likeness:jaw,nose,mole,buzz/lookalike; Light:45°L-key,R-rim,3:1/flipped; Palette:hex+K/neon-cast; Texture:grain+pores/waxy-halos.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
