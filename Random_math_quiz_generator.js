// Q9: Random Math Quiz Generator

let num1 = Math.floor(Math.random() * 20) + 1;
let num2 = Math.floor(Math.random() * 20) + 1;
let operators = ['+', '-', '*', '/'];
let randomOp = operators[Math.floor(Math.random() * operators.length)];
let correctAnswer;

switch (randomOp) {
  case '+':
    correctAnswer = num1 + num2;
    break;
  case '-':
    correctAnswer = num1 - num2;
    break;
  case '*':
    correctAnswer = num1 * num2;
    break;
  case '/':
    correctAnswer = (num1 / num2).toFixed(2);
    break;
}

console.log(`Question: ${num1} ${randomOp} ${num2} = ?`);
console.log(`Correct Answer: ${correctAnswer}`);
