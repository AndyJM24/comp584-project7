// Day 9: Encoding Error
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
  console.error("Paste your Day 9 puzzle input into input.txt.");
  process.exit(1);
}

// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// https://nodejs.org/api/process.html#processexitcode

// The regular puzzle uses the previous 25 numbers
// Use 5 as the argument when running the example
// https://nodejs.org/api/process.html#processargv
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger
const preamble = Number(process.argv[2] ?? 25);
if (!Number.isInteger(preamble) || preamble < 2) {
  console.error("Use an integer of at least 2 for the preamble length.");
  process.exit(1);
}

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
const numbers = input.split(/\r?\n/).map(Number);

function hasSum(index) {
  // Checks pairs with different values from just the preamble
  for (let i = index - preamble; i < index; i++) {
    for (let j = i + 1; j < index; j++) {
      if (numbers[i] !== numbers[j] && numbers[i] + numbers[j] === numbers[index]) {
        return true;
      }
    }
  }

  return false;
}

function findInvalidNumber() {
  for (let i = preamble; i < numbers.length; i++) {
    if (!hasSum(i)) {
      return numbers[i];
    }
  }

  return null;
}

function findWeakness(target) {
  // Adds one number at a time and keeps track of the sum, smallest, and largest numbers
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
  for (let start = 0; start < numbers.length - 1; start++) {
    let sum = numbers[start];
    let smallest = numbers[start];
    let largest = numbers[start];

    // Starting at start + 1 makes sure at least 2 numbers are used
    for (let end = start + 1; end < numbers.length; end++) {
      const value = numbers[end];
      sum += value;
      smallest = Math.min(smallest, value);
      largest = Math.max(largest, value);

      if (sum === target) {
        return smallest + largest;
      }
    }
  }

  return null;
}

const part1 = findInvalidNumber();
const part2 = part1 === null ? null : findWeakness(part1);
console.log("Part 1:", part1 ?? "No invalid number found");
console.log("Part 2:", part2 ?? "No matching range found");