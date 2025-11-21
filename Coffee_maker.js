
"use strict";

function waitRandom(minMs = 1000, maxMs = 2000) {
  const ms = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise(resolve => setTimeout(resolve, ms));
}

function boilWater() {
  return waitRandom().then(() => {
    if (Math.random() < 0.15) throw new Error("Boiler failure");
    console.log("Step: Water boiled");
    return "hot water";
  });
}

function brewCoffee(water) {
  return waitRandom().then(() => {
    if (Math.random() < 0.15) throw new Error("Coffee grounds missing");
    console.log("Step: Coffee brewed using", water);
    return "fresh coffee";
  });
}

function pourCup(coffee) {
  return waitRandom().then(() => {
    if (Math.random() < 0.1) throw new Error("Cup cracked");
    console.log("Step: Coffee poured into cup:", coffee);
    return "coffee in cup";
  });
}

// Use Promise chaining
boilWater()
  .then(water => brewCoffee(water))
  .then(coffee => pourCup(coffee))
  .then(() => {
    console.log("Coffee ready for the team!");
  })
  .catch(err => {
    console.error("Coffee process failed:", err.message);
  });

/*
 Run: node q1_async_coffee.js
*/
