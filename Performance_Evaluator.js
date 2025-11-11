// Q4: Academic Performance Evaluator

let marks = [85, 72, 90, 65, 88]; // marks of 5 subjects

// Validation: if any subject < 35 → Detained
let anyFail = marks.some(m => m < 35);
let total = marks.reduce((a, b) => a + b, 0);
let percentage = total / marks.length;

if (anyFail) {
  console.log("Detained (subject below 35 marks)");
} else if (percentage >= 85) {
  console.log(`Promoted with Distinction (${percentage.toFixed(2)}%)`);
} else if (percentage >= 50) {
  console.log(`Promoted (${percentage.toFixed(2)}%)`);
} else {
  console.log(`Detained (${percentage.toFixed(2)}%)`);
}
