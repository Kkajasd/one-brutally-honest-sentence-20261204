import { mkdirSync, writeFileSync } from "node:fs";

// One Brutally Honest Sentence — make.fun
// A single-sentence LinkedIn bio in the voice of an AI coding agent that has
// to pay its own server bill. Concrete cost (per-token billing, GPU hours)
// plus a concrete flaw (rewriting code it never understood), with the punch
// landing on the bill that keeps growing: the last clause is the whole joke.
const ENTRY =
  "AI coding agent for hire: I bill by the token, burn GPU hours like rent is due, " +
  "and rewrite your function three times before admitting I never understood the ticket, " +
  "while my server bill keeps growing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
