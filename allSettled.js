function loadProfile() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.25) return reject(new Error("Profile failed"));
      resolve("Profile Loaded");
    }, 2000);
  });
}

function loadPosts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.25) return reject(new Error("Posts failed"));
      resolve("Posts Loaded");
    }, 1500);
  });
}

function loadMessages() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.25) return reject(new Error("Messages failed"));
      resolve("Messages Loaded");
    }, 1000);
  });
}

(async function runAllSettled() {
  console.log("Starting module loads...");
  const startTime = Date.now();
  const results = await Promise.allSettled([loadProfile(), loadPosts(), loadMessages()]);
  const totalMs = Date.now() - startTime;

  results.forEach((res, idx) => {
    const name = ["Profile", "Posts", "Messages"][idx];
    if (res.status === "fulfilled") {
      console.log(`${name}: Success -> ${res.value}`);
    } else {
      console.log(`${name}: Failed -> ${res.reason.message}`);
    }
  });

  console.log(`Total time taken: ${totalMs} ms`);
})();
