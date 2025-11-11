// Q2: Multi-Type Data Summary

// Declare variables of multiple types
let fullName = "Pragati Kavra";
let age = 21;
let isStudent = true;
let hobbies = ["Reading", "Coding", "Music"];
let address = { city: "Kasganj", country: "India" };
let middleName = null;
let futureGoal; // undefined

// Prepare data summary
let dataSummary = [
  { Label: "Name", Value: fullName, Type: typeof fullName },
  { Label: "Age", Value: age, Type: typeof age },
  { Label: "Is Student", Value: isStudent, Type: typeof isStudent },
  { Label: "Hobbies", Value: hobbies, Type: Array.isArray(hobbies) ? "Array" : typeof hobbies },
  { Label: "Address", Value: JSON.stringify(address), Type: typeof address },
  { Label: "Middle Name", Value: middleName, Type: typeof middleName },
  { Label: "Future Goal", Value: futureGoal, Type: typeof futureGoal }
];

// Display formatted table
console.table(dataSummary);
