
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
  console.error("Paste your Day 1 puzzle input into input.txt.");
  process.exit(1);
}
// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// Splits the input by each line and converts them into numbers
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
const numbers = input.split(/\r?\n/).map(Number);
const target = 2020;

function findPairProduct() {
  // Starting j after i makes sure the same entry isn't picked twice
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === target) {
        return numbers[i] * numbers[j];
      }
    }
  }

  return null;
}
function findTripleProduct() {
  // Each index starts after the previous one so the same group of 3 isn't checked twice
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      for (let k = j + 1; k < numbers.length; k++) {
        if (numbers[i] + numbers[j] + numbers[k] === target) {
          return numbers[i] * numbers[j] * numbers[k];
        }
      }
    }
  }
  return null;
}
console.log("Part 1:", findPairProduct() ?? "No matching pair");
console.log("Part 2:", findTripleProduct() ?? "No matching triple");