import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "By June 2027, a dozen eggs costs a day's wages on Elm Street, and the shopkeeper writes the price in pencil because it changes by noon.", "utf8");
