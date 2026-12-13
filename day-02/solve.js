// Day 2: Password Philosophy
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
  console.error("Paste your Day 2 puzzle input into input.txt.");
  process.exit(1);
}

// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// https://nodejs.org/api/process.html#processexitcode

// Pulls the first number, second number, letter, and password from each line
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
const lines = input.split(/\r?\n/);
let part1 = 0;
let part2 = 0;

for (const line of lines) {
  const [, first, second, letter, password] =
    line.match(/^(\d+)-(\d+) ([a-z]): ([a-z]+)$/);
  const lower = Number(first);
  const upper = Number(second);

  // Counts how many times the letter appears and checks if it is within the given range
  let matches = 0;
  for (const character of password) {
    if (character === letter) {
      matches++;
    }
  }

  if (matches >= lower && matches <= upper) {
    part1++;
  }

  // The positions start at 1 so subtract 1 when checking the index
  // Only one of the two positions can contain the letter
  const firstMatches = password[lower - 1] === letter;
  const secondMatches = password[upper - 1] === letter;
  if (firstMatches !== secondMatches) {
    part2++;
  }
}

console.log("Part 1:", part1);
console.log("Part 2:", part2);