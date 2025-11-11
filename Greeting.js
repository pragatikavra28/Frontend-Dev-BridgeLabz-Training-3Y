// Q1: Personalized Login Greeting

// Declare variables
let userName = "Pragati"; // change name if needed
let currentHour = new Date().getHours(); // get current hour (0–23)

// Determine greeting based on time
if (currentHour < 12) {
  console.log(`Good Morning ${userName}!`);
} else if (currentHour < 17) {
  console.log(`Good Afternoon ${userName}!`);
} else {
  console.log(`Good Evening ${userName}!`);
}
