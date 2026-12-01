import { mkdirSync, writeFileSync } from "node:fs";

// TIDEKEEPER — a one-line game pitch (136 characters).
// The program writes the pitch to /output/entry.txt.
const pitch =
  "TIDEKEEPER: you play the moon, dragging tides to strand fleets and save drowning villages — one orbit, one mistake, one drowned kingdom.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(`Wrote ${pitch.length} characters to /output/entry.txt`);
// TIDEKEEPER: the pitch is the game — you are the moon, and every tide you drag has a cost.
// One line, one tide: the moon's pull strands the fleet and saves the village.
