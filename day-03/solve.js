// Day 3: Toboggan Trajectory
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
  console.error("Paste your Day 3 puzzle input into input.txt.");
  process.exit(1);
}

// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// https://nodejs.org/api/process.html#processexitcode

// Each line represents one row of the map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const rows = input.split(/\r?\n/);
const width = rows[0].length;

function countTrees(right, down) {
  let trees = 0;
  let column = right;

  // Starts after moving down so the starting spot isn't counted
  // The % wraps the column back to the start when it reaches the end
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
  for (let row = down; row < rows.length; row += down) {
    if (rows[row][column % width] === "#") {
      trees++;
    }

    column += right;
  }

  return trees;
}

const part1 = countTrees(3, 1);
const slopes = [[1, 1], [3, 1], [5, 1], [7, 1], [1, 2]];
let part2 = 1;

// Counts the trees for each slope and multiplies all the totals
for (const [right, down] of slopes) {
  part2 *= countTrees(right, down);
}

console.log("Part 1:", part1);
console.log("Part 2:", part2);