import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
// Elm Street, June 2027: eggs are priced like wages now — chalk, not ink, because the number moves twice a day.
writeFileSync("/output/entry.txt", "By June 2027, a dozen eggs costs a day's wages on Elm Street, and the shopkeeper chalks the price twice a day because it changes by noon.", "utf8");
