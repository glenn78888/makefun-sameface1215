import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = [
  "1.STYLE:Portra 160 120mm editorial photo, fine grain, real pores, matte weave; palette 55% #23383D slate, 30% #C4A57B sand, 15% #9E4A32 rust.",
  "2.LIGHT:45° cam-left soft key (+25°,4400K), 6200K cool fill (3:1), 140° rear-right rim (5500K), lifted matte blacks.",
  "3.TEMPLATE:[1]+[2]+{CHAR}+{CAM=80mm f/2.8 chest}+{POSE=3/4, hands shown}+{WARD=ivory linen}+{SCENE=stone arch}. Lock 1-2; swap {CHAR} or slots.",
  "4.CHAR=Nadia Okafor:diamond face, tapered chin; 1.1-eye-gap almond amber eyes; arched thick brows; straight rounded nose; full lips, L-dimple; espresso skin, pores, R-temple mole; low round hairline, coiled buzz.",
  "5.SCENES(Nadia):A)50mm waist|holding shears|ivory linen|misty glasshouse B)80mm chest|hand on book|slate wool coat|oak library C)80mm bust|fingers on rail|rust knit|dusk roof",
  "6.QA(Pass/Fail):Eyes=almond 1.1-gap/drift; Hands=5 clean digits/warped; Face=jaw,nose,mole,buzz/lookalike; Light=L-key+R-rim 3:1/flipped; Palette=hex+K/creep; Tex=fine grain+pores/waxy-noisy.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
