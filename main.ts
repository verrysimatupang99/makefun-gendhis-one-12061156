import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  surprise: number;
  specificity: number;
  freshness: number;
  rhythm: number;
  voice: number;
};

const candidates: Candidate[] = [
  {
    text: "Our biggest game is delayed again because one tester held a funeral for the first enemy she ever killed, and QA is still in the procession.",
    surprise: 10,
    specificity: 10,
    freshness: 10,
    rhythm: 10,
    voice: 10,
  },
  {
    text: "Our biggest game is delayed again because the final boss recognized the tutorial grandmother's soup and whispered 'barley'; our QA lead has been sitting with him since Tuesday.",
    surprise: 10,
    specificity: 9,
    freshness: 10,
    rhythm: 8,
    voice: 9,
  },
  {
    text: "We’re delaying the game because fourteen testers beat the final boss, then reloaded their saves so he could win once; mercy remains dangerously unbalanced.",
    surprise: 8,
    specificity: 8,
    freshness: 9,
    rhythm: 9,
    voice: 10,
  },
  {
    text: "We’re delaying the game because nine out of ten testers skipped the finale to spend forty minutes petting the innkeeper’s dog, and we can’t ship an ending that doesn’t deserve him.",
    surprise: 7,
    specificity: 9,
    freshness: 8,
    rhythm: 8,
    voice: 8,
  },
  {
    text: "We’re delaying the game because one tester named all 6,284 procedural rabbits, and now the extinction event reads less like a finale than a crime scene.",
    surprise: 8,
    specificity: 9,
    freshness: 8,
    rhythm: 8,
    voice: 7,
  },
  {
    text: "We’re delaying the game because we built the tavern too cozy, and now testers keep founding book clubs while the apocalypse waits politely outside.",
    surprise: 7,
    specificity: 7,
    freshness: 8,
    rhythm: 9,
    voice: 8,
  },
  {
    text: "We’re delaying the game because playtesters spent six hours arranging chairs in the hero’s kitchen and filed the boss fight as a bug for interrupting them.",
    surprise: 7,
    specificity: 8,
    freshness: 7,
    rhythm: 8,
    voice: 8,
  },
  {
    text: "We’re delaying the game because the kindly tutorial grandmother is the final boss’s grandmother, and she keeps packing lunch for the hero sent to kill him.",
    surprise: 8,
    specificity: 8,
    freshness: 9,
    rhythm: 8,
    voice: 7,
  },
];

const characterCount = (text: string): number => Array.from(text).length;

const rubricScore = (candidate: Candidate): number =>
  candidate.surprise * 0.3 +
  candidate.specificity * 0.25 +
  candidate.freshness * 0.2 +
  candidate.rhythm * 0.15 +
  candidate.voice * 0.1;

const terminalMarkCount = (text: string): number =>
  Array.from(text).filter((character) => ".!?".includes(character)).length;

const validCandidates = candidates.filter(({ text }) => {
  const count = characterCount(text);
  return (
    text.trim().length > 0 &&
    count <= 200 &&
    !/[\r\n]/.test(text) &&
    terminalMarkCount(text) === 1 &&
    /[.!?]$/.test(text)
  );
});

if (validCandidates.length === 0) {
  throw new Error("no valid candidate fits the 200-character gate");
}

const selected = validCandidates.reduce((best, candidate) =>
  rubricScore(candidate) > rubricScore(best) ? candidate : best,
);

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const artifactPath = join(outputDirectory, "entry.txt");

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(artifactPath, selected.text, "utf8");
