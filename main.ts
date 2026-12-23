// Strategy note: bid the smallest amount that can legally win the order.
// Delivery cost is 3 points per capacity unit, so the cheapest valid bid
// for an order of a given size is 3*size + 1. We place that bid whenever
// it fits under the price ceiling and the remaining capacity covers the
// order; otherwise no valid bid exists for us and we pass. The decision
// depends only on the numbers on each input line, so repeated runs on the
// same input always produce byte-identical output.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.argv[2] || "/input";
const outputDir = process.argv[3] || "/output";

const inputName = readdirSync(inputDir)
  .filter((name) => name.endsWith(".in"))
  .sort()[0];
const caseId = inputName.slice(0, -3);

const tokens = readFileSync(join(inputDir, inputName), "utf8")
  .split(/\s+/)
  .filter((token) => token.length > 0)
  .map((token) => Number.parseInt(token, 10));

const count = tokens[0] || 0;
const answers = [];

for (let i = 0; i < count; i++) {
  const base = 1 + i * 5;
  const size = tokens[base + 1];
  const ceiling = tokens[base + 2];
  const capacity = tokens[base + 3];
  const cheapestValidBid = 3 * size + 1;
  if (size <= capacity && cheapestValidBid <= ceiling) {
    answers.push(String(cheapestValidBid));
  } else {
    answers.push("pass");
  }
}

mkdirSync(outputDir, { recursive: true });
const body = answers.length > 0 ? answers.join("\n") + "\n" : "";
writeFileSync(join(outputDir, caseId + ".out"), body);
