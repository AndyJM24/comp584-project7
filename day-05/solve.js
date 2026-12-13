// Day 5: Binary Boarding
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
  console.error("Paste your Day 5 puzzle input into input.txt.");
  process.exit(1);
}

// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// https://nodejs.org/api/process.html#processexitcode

function getSeatId(pass) {
  let id = 0;

  // The row and column bits together make the seat ID
  // F and L are treated as 0
  // B and R are treated as 1
  // Multiplying by 2 shifts the bits over to the left
  for (const character of pass) {
    const bit = character === "B" || character === "R" ? 1 : 0;
    id = id * 2 + bit;
  }

  return id;
}

// Sorts the seat IDs from lowest to highest so the last ID is the largest
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
const seatIds = input.split(/\r?\n/).map(getSeatId);
seatIds.sort((a, b) => a - b);

const part1 = seatIds[seatIds.length - 1];
let part2 = null;

// A gap of 2 means there is an empty seat between two occupied seats
for (let i = 1; i < seatIds.length; i++) {
  if (seatIds[i] - seatIds[i - 1] === 2) {
    part2 = seatIds[i] - 1;
    break;
  }
}

console.log("Part 1:", part1);
console.log("Part 2:", part2 ?? "No seat with both neighbors found");