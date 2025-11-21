function submitOrder(orderPayload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() >= 0.5;
      if (success) {
        resolve("Order accepted: " + JSON.stringify(orderPayload));
      } else {
        reject(new Error("Random network error"));
      }
    }, 500); // quick simulation
  });
}

async function processOrder(orderPayload) {
  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const result = await submitOrder(orderPayload);
      console.log(`Attempt ${attempt}: Success`);
      console.log("Result:", result);
      return result;
    } catch (err) {
      console.warn(`Attempt ${attempt}: Failed - ${err.message}`);
      if (attempt === maxAttempts) {
        throw new Error("Order could not be processed");
      }
      // optional backoff
      await new Promise(r => setTimeout(r, 300));
    }
  }
}

// Run
(async () => {
  try {
    await processOrder({ id: 123, item: "Laptop", qty: 1 });
    console.log("Order processed successfully");
  } catch (err) {
    console.error("Final error:", err.message);
  }
})();