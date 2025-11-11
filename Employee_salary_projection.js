// Q8: Employee Salary Projection

let currentSalary = 50000; // starting salary
let incrementRate = 10; // percent
let salaryData = [];

// Calculate salary for 5 years
for (let year = 1; year <= 5; year++) {
  currentSalary += (currentSalary * incrementRate) / 100; // apply increment
  salaryData.push({ Year: year, "Projected Salary": Math.round(currentSalary) });
}

// Display results
console.table(salaryData);
