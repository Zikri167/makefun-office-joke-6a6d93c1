import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const joke =
  "Our AI coworker kept its camera off, said nothing, and still left the meeting with the notes, two action items, and the blame.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, joke, "utf8");
