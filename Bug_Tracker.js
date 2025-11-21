function getBugs() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // simulate 20% failure
      const apiFailed = Math.random() < 0.2;
      if (apiFailed) {
        reject(new Error("Failed to fetch bugs from API"));
      } else {
        resolve(["UI glitch", "API timeout", "Login failure"]);
      }
    }, 1000);
  });
}

getBugs()
  .then(bugs => {
    console.log("Bugs fetched:");
    console.table(bugs.map((bug, idx) => ({ id: idx + 1, bug })));
  })
  .catch(err => {
    console.error("Error fetching bugs:", err.message);
  });