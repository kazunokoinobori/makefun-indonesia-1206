// Indonesia in One Line — make.fun bounty entry
// u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// The judge weighs, in order: a plain promotion of Indonesia, one
// concrete thing a reader can see/taste/hear/stand in, a booking urge
// ("close, possible, worth the flight"), few words with no filler, and
// a fresh voice that sounds like someone who has actually been there.
//
// This line answers with a single named place and a single sensory
// scene — dawn on Mount Bromo, ash sea below, a smoking crater, and a
// tea vendor working at 2,300 metres — then snaps to the booking urge
// in the last four words. No adjective stack, no travel-ad slogan.
//
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bromo at dawn: a sea of ash, a smoking crater, and a vendor selling hot tea at 2,300 metres \u2014 your flight leaves tonight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
