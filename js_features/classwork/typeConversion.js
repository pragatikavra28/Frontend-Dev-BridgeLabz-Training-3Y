/* Q1. Convert the following to Number, Boolean, and String:

"50", "hello", false, null, "100px"

Hint:
Use → Number(), Boolean(), String()
"100px" becomes NaN
*/

let values = ["50", "hello", false, null, "100px"];

values.forEach(value => {
    let num = Number(value);
    let bool = Boolean(value);
    let str = String(value);
    console.log(`Original: ${value}, Number: ${num}, Boolean: ${bool}, String: ${str}`);
});