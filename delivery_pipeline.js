function randomDelay(min = 1000, max = 2000) {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise(resolve => setTimeout(resolve, ms));
}

function stepFactory(stepName, failProbability = 0.15) {
  return async function () {
    await randomDelay();
    if (Math.random() < failProbability) {
      throw new Error(`${stepName} failed`);
    }
    return `${stepName} done`;
  };
}

const takeOrder = stepFactory("Order taken");
const prepare = stepFactory("Food prepared");
const pack = stepFactory("Package ready");
const dispatch = stepFactory("Out for delivery");
const deliver = stepFactory("Delivered");

async function runPipeline() {
  console.log("Start Pipeline");
  try {
    const r1 = await takeOrder();
    console.log("Step 1:", r1);

    const r2 = await prepare();
    console.log("Step 2:", r2);

    const r3 = await pack();
    console.log("Step 3:", r3);

    const r4 = await dispatch();
    console.log("Step 4:", r4);

    const r5 = await deliver();
    console.log("Delivery completed!", r5);
  } catch (err) {
    console.error("Pipeline failed!", err.message);
  }
}

runPipeline();
