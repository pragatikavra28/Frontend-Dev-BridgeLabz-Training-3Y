/* Convert "45.67" into a number and check if valid.
Hint:
Use parseFloat()
Check using isNaN(value) */


let str = "45.67";
let num = parseFloat(str);

if (!isNaN(num)) {
    console.log(`The number is: ${num}`);
} else {
    console.log("Invalid number");
}