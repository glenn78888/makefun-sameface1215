import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = [
  "1.STYLE:120 Portra 160 photo; fine grain, pores, matte, no airbrush; 55% slate #23383D, 30% sand #C4A57B, 15% rust #9E4A32.",
  "2.LIGHT:45° cam-L soft key (+25°,4400K), 6200K fill (3:1 contrast), 140° rear-R rim (5500K), matte blacks.",
  "3.TEMPLATE:[1]+[2]+{CHAR}+{CAMERA=80mm f/2.8}+{POSE=3/4 L, hands shown}+{WARDROBE=sand linen}+{SCENE=stone arch}. Lock 1-2; swap slots or {CHAR} for any face.",
  "4.CHAR=Nadia Okafor:diamond face, tapered chin; 1-eye-gap almond amber eyes; arched dense brows; straight round-tip nose; full lips, L-dimple; espresso pored skin, R-temple mole; low round hairline, coiled buzz.",
  "5.SCENES(Nadia;[3]):",
  "A)50mm waist|front, holds shears|sand linen|glasshouse",
  "B)80mm chest|3/4 R, holds book|slate coat|oak library",
  "C)80mm bust|3/4 L, hand on rail|rust knit|dusk roof",
  "6.QA(Pass/Fail):Eyes:almond 1-eye-gap/round; Hands:5 digits/fused; Likeness:jaw,nose,mole,buzz/drift; Light:L-key,R-rim,3:1/flip; Palette:hex+K/neon; Texture:grain+pores/waxy,noise.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
