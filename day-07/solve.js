// Day 7: Handy Haversacks
// https://nodejs.org/api/modules.html#requireid
const fs = require("node:fs");
const path = require("node:path");

// Reads input.txt from the same folder as solve.js regardless of where the command is run
// https://nodejs.org/api/path.html#pathjoinpaths
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
const inputPath = path.join(__dirname, "input.txt");
let input;
try {
  input = fs.readFileSync(inputPath, "utf8").trim();
} catch (error) {
  console.error("Could not read input.txt: " + error.message);
  process.exit(1);
}

if (input === "") {
  console.error("Paste your Day 7 puzzle input into input.txt.");
  process.exit(1);
}

// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// https://nodejs.org/api/process.html#processexitcode

// Each bag color is paired with the colors and amounts it contains
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
const rules = new Map();

for (const line of input.split(/\r?\n/)) {
  const [outerColor, contents] = line.split(" bags contain ");
  const children = [];

  if (contents !== "no other bags.") {
    for (const item of contents.split(", ")) {
      const [, amount, color] = item.match(/^(\d+) (.+) bags?\.?$/);
      children.push({ color, count: Number(amount) });
    }
  }

  rules.set(outerColor, children);
}

const target = "shiny gold";
const canContainGold = new Map();

function canContainTarget(color) {
  // Uses the saved result if this color has already been checked
  if (canContainGold.has(color)) {
    return canContainGold.get(color);
  }

  for (const child of rules.get(color)) {
    if (child.color === target || canContainTarget(child.color)) {
      canContainGold.set(color, true);
      return true;
    }
  }
  canContainGold.set(color, false);
  return false;
}
const totals = new Map();
function countBagsInside(color) {
  if (totals.has(color)) {
    return totals.get(color);
  }
  let total = 0;
  for (const child of rules.get(color)) {
    // Counts each inner bag along with the bags that it contains
    total += child.count * (1 + countBagsInside(child.color));
  }
  totals.set(color, total);
  return total;
}
let part1 = 0;
for (const color of rules.keys()) {
  if (color !== target && canContainTarget(color)) {
    part1++;
  }
}
console.log("Part 1:", part1);
console.log("Part 2:", countBagsInside(target));