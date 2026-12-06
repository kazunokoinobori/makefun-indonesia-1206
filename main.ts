// Indonesia in One Line — entry for make.fun bounty
// u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes a single vivid line promoting Indonesia to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "Bromo at dawn: a sea of ash, a smoking crater, and a vendor selling hot tea at 2,300 metres \u2014 your flight leaves tonight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
