function stage(name, cb) {
  setTimeout(() => {
    console.log("Stage complete:", name);
    cb(null, name + " result");
  }, 1000);
}

// ---- Callback Hell version ----
function pipelineWithCallbacks() {
  console.log("Starting pipeline (callbacks)");
  stage("design", (err1, res1) => {
    if (err1) return console.error(err1);
    stage("build", (err2, res2) => {
      if (err2) return console.error(err2);
      stage("test", (err3, res3) => {
        if (err3) return console.error(err3);
        stage("deploy", (err4, res4) => {
          if (err4) return console.error(err4);
          stage("celebrate", (err5, res5) => {
            if (err5) return console.error(err5);
            console.log("Pipeline finished (callbacks)");
          });
        });
      });
    });
  });
}

// ---- Async/Await version ----
function stagePromise(name) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Stage complete:", name);
      resolve(name + " result");
    }, 1000);
  });
}

async function pipelineWithAsyncAwait() {
  console.log("Starting pipeline (async/await)");
  try {
    await stagePromise("design");
    await stagePromise("build");
    await stagePromise("test");
    await stagePromise("deploy");
    await stagePromise("celebrate");
    console.log("Pipeline finished (async/await)");
  } catch (err) {
    console.error("Pipeline error:", err);
  }
}

/*
 Why async/await is better:
 - Avoids deeply nested callbacks, linear readable flow.
 - Easier to reason, try/catch handles errors consistently.
*/

// Run both (sequentially to keep console readable)
pipelineWithCallbacks();
setTimeout(() => {
  pipelineWithAsyncAwait();
}, 7000); // start after callback version likely finished (approx 5s)
