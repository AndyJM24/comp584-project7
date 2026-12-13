// Day 10: Adapter Array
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
  console.error("Paste your Day 10 puzzle input into input.txt.");
  process.exit(1);
}

// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// https://nodejs.org/api/process.html#processexitcode

// Sorts the adapter ratings from lowest to highest
// The device is 3 jolts higher than the last adapter
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
const ratings = input.split(/\r?\n/).map(Number);
ratings.sort((a, b) => a - b);
const device = ratings[ratings.length - 1] + 3;
ratings.push(device);
let previous = 0;
let ones = 0;
let threes = 0;
// Starts at 0 and counts the jumps between adapters
for (const rating of ratings) {
  const difference = rating - previous;
  if (difference === 1) {
    ones++;
  } else if (difference === 3) {
    threes++;
  }
  previous = rating;
}
// There is initially only 1 way to reach the 0-jolt outlet
// BigInt keeps the total accurate even when there are a lot of possible paths
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt
const ways = new Map([[0, 1n]]);
for (const rating of ratings) {
  // An adapter can be reached by a jump of 1, 2, or 3 jolts
  const count = (ways.get(rating - 1) ?? 0n)
    + (ways.get(rating - 2) ?? 0n)
    + (ways.get(rating - 3) ?? 0n);
  ways.set(rating, count);
}
// Converts the BigInt to a string so the output does not have the n at the end
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt/toString
console.log("Part 1:", ones * threes);
console.log("Part 2:", ways.get(device).toString());