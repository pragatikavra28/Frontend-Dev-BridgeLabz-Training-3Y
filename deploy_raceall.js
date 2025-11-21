function serverA() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.15) return reject(new Error("Server A failure"));
      resolve("Server A done (2s)");
    }, 2000);
  });
}

function serverB() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.15) return reject(new Error("Server B failure"));
      resolve("Server B done (3s)");
    }, 3000);
  });
}

// Promise.all
Promise.all([serverA(), serverB()])
  .then(results => {
    console.log("Deployment completed for all servers");
    console.log("Results:", results);
  })
  .catch(err => {
    console.error("Deployment failed for all:", err.message);
  });

// Promise.race
Promise.race([serverA(), serverB()])
  .then(fastest => {
    console.log("Fastest response:", fastest);
  })
  .catch(err => {
    console.error("Race failed:", err.message);
  });
