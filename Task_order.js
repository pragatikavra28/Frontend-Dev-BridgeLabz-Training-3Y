console.log("Start");

// macrotask
setTimeout(() => {
  console.log("Macrotask: setTimeout callback");
}, 0);

// microtask
Promise.resolve().then(() => {
  console.log("Microtask: Promise.then callback");
});

// synchronous
console.log("Synchronous log between");

// End
console.log("End");
