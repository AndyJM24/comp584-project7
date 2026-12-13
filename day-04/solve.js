// Day 4: Passport Processing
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
  console.error("Paste your Day 4 puzzle input into input.txt.");
  process.exit(1);
}

// Prints out the answers for both parts in the terminal
// https://nodejs.org/api/console.html
// https://nodejs.org/api/process.html#processexitcode

// Blank lines separate the passports and each field is split into a key and value
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
const passports = [];
for (const block of input.split(/\r?\n(?:[ \t]*\r?\n)+/)) {
  const passport = {};
  for (const field of block.split(/\s+/)) {
    const [key, value] = field.split(":");
    passport[key] = value;
  }
  passports.push(passport);
}

const requiredFields = ["byr", "iyr", "eyr", "hgt", "hcl", "ecl", "pid"];
const eyeColors = ["amb", "blu", "brn", "gry", "grn", "hzl", "oth"];

// every() checks if the passport has all the required fields
// cid is not a required field
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
function hasRequiredFields(passport) {
  return requiredFields.every((field) => passport[field] !== undefined);
}

// Makes sure the year is 4 digits and is in the correct range
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number
function validYear(value, minimum, maximum) {
  return /^\d{4}$/.test(value)
    && Number(value) >= minimum
    && Number(value) <= maximum;
}

function validHeight(value) {
  // Checks the height range based on whether it is in centimeters or inches
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
  const height = value.match(/^(\d+)(cm|in)$/);
  if (!height) {
    return false;
  }

  const amount = Number(height[1]);
  if (height[2] === "cm") {
    return amount >= 150 && amount <= 193;
  }

  return amount >= 59 && amount <= 76;
}

function hasValidValues(passport) {
  // Checks the entire value so extra characters make it invalid
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
  return validYear(passport.byr, 1920, 2002)
    && validYear(passport.iyr, 2010, 2020)
    && validYear(passport.eyr, 2020, 2030)
    && validHeight(passport.hgt)
    && /^#[0-9a-f]{6}$/.test(passport.hcl)
    && eyeColors.includes(passport.ecl)
    && /^\d{9}$/.test(passport.pid);
}

let part1 = 0;
let part2 = 0;
for (const passport of passports) {
  if (hasRequiredFields(passport)) {
    part1++;
    if (hasValidValues(passport)) {
      part2++;
    }
  }
}

console.log("Part 1:", part1);
console.log("Part 2:", part2);