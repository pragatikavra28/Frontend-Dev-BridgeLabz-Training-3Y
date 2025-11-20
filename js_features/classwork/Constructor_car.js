"use strict";

// Constructor Function
function Car(model, price) {
    this.model = model;
    this.price = price;
}

// Prototype Function
Car.prototype.showInfo = function () {
    console.log(`Model: ${this.model}, Price: ${this.price}`);
};

// Creating an object
const car1 = new Car("Honda City", 1200000);
console.log("Original Car:");
car1.showInfo();

// --------------------------------------------
// Shallow Copy using spread operator
// --------------------------------------------
const shallowCopy = { ...car1 };
console.log("\nShallow Copy (Spread Operator):");
console.log(shallowCopy);

// Modify shallow copy
shallowCopy.model = "Maruti Swift";
console.log("After modifying shallow copy model:");
console.log("Original Car Model:", car1.model);
console.log("Shallow Copy Model:", shallowCopy.model);

// --------------------------------------------
// Copy using Object.assign()
// --------------------------------------------
const assignedCopy = Object.assign({}, car1);
console.log("\nObject.assign() Copy:");
console.log(assignedCopy);

// Modify assigned copy
assignedCopy.price = 900000;
console.log("After modifying assigned copy price:");
console.log("Original Car Price:", car1.price);
console.log("Assigned Copy Price:", assignedCopy.price);
