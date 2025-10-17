const input = "a3b2c4a1";

let decompressed = "";
for (let i = 0; i < input.length; i += 2) {
    const letter = input[i];
    const count = Number(input[i + 1]);
    decompressed += letter.repeat(count);
}

let letterCounts = {};
for (let i = 0; i < decompressed.length; i++) {
    const letter = decompressed[i];
    letterCounts[letter] ? letterCounts[letter]++ : letterCounts[letter] = 1;
}

let mostFrequent = "";
let maxCount = 0;
for (let letter in letterCounts) {
    letterCounts[letter] > maxCount ? (maxCount = letterCounts[letter], mostFrequent = letter) : null;
}

let uniqueLetters = Object.keys(letterCounts).length;

const result = {
    decompressed,
    mostFrequent,
    uniqueLetters
};

console.log(result);