// Q3: Monthly Expense Tracker

let expenses = [5000, 2000, 8000, 3000, 1500]; // [food, travel, rent, bills, leisure]

// Calculate total and average
let total = expenses.reduce((sum, val) => sum + val, 0);
let average = total / expenses.length;

// Add 10% tax
let finalAmount = total + (total * 0.1);

// Display results
console.log(`Total Expenses: ₹${total.toFixed(2)}`);
console.log(`Average Expense: ₹${average.toFixed(2)}`);
console.log(`Final Amount after 10% Tax: ₹${finalAmount.toFixed(2)}`);
