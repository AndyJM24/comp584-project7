// Day 6: Custom Customs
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
  console.error("Paste your Day 6 puzzle input into input.txt.");
  process.exit(1);
}

// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// https://nodejs.org/api/process.html#processexitcode

// Blank lines separate each group
// Each line within a group is one person's answers
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const groups = input.split(/\r?\n(?:[ \t]*\r?\n)+/);
let part1 = 0;
let part2 = 0;

for (const group of groups) {
  const people = group.split(/\r?\n/);

  // A Set only keeps one copy of each letter
  // Starts the shared answers with the first person's letters
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
  const anyone = new Set();
  const everyone = new Set(people[0]);

  for (const answers of people) {
    const currentAnswers = new Set(answers);
    for (const letter of currentAnswers) {
      anyone.add(letter);
    }

    // Removes the letter if the current person didn't answer yes to it
    for (const letter of everyone) {
      if (!currentAnswers.has(letter)) {
        everyone.delete(letter);
      }
    }
  }

  part1 += anyone.size;
  part2 += everyone.size;
}

console.log("Part 1:", part1);
console.log("Part 2:", part2);