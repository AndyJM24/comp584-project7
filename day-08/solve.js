// Day 8: Handheld Halting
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
  console.error("Paste your Day 8 puzzle input into input.txt.");
  process.exit(1);
}

// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// https://nodejs.org/api/process.html#processexitcode

// Splits each line into an instruction and its number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
const instructions = input.split(/\r?\n/).map(function (line) {
  const [operation, argument] = line.split(" ");
  return { operation, amount: Number(argument) };
});

function runProgram(flipIndex = -1) {
  let accumulator = 0;
  let index = 0;

  // If an instruction runs twice then the program is stuck in a loop
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
  const visited = new Set();

  while (index >= 0 && index < instructions.length && !visited.has(index)) {
    visited.add(index);
    const instruction = instructions[index];
    let operation = instruction.operation;

    // Swaps one instruction for this run without changing the original
    if (index === flipIndex) {
      operation = operation === "jmp" ? "nop" : "jmp";
    }

    if (operation === "acc") {
      accumulator += instruction.amount;
      index++;
    } else if (operation === "jmp") {
      index += instruction.amount;
    } else {
      index++;
    }
  }

  return { accumulator, terminated: index === instructions.length };
}

const part1 = runProgram().accumulator;
let part2 = null;

// Tries changing jmp or nop one at a time until the program reaches the end
for (let i = 0; i < instructions.length; i++) {
  if (instructions[i].operation === "acc") {
    continue;
  }

  const result = runProgram(i);
  if (result.terminated) {
    part2 = result.accumulator;
    break;
  }
}

console.log("Part 1:", part1);
console.log("Part 2:", part2 ?? "No terminating change found");