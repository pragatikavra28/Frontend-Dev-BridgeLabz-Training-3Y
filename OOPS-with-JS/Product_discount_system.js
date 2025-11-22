"use strict";

function Product(name, price) {
    this.name = name;
    this.price = price;
}

Product.prototype.applyDiscount = function (percent) {
    const discountAmount = (this.price * percent) / 100;
    return this.price - discountAmount;
};

// Testing
const p1 = new Product("Laptop", 50000);
const p2 = new Product("Mobile", 20000);
const p3 = new Product("Headphones", 2000);

console.log(p1.name, p1.applyDiscount(10));
console.log(p2.name, p2.applyDiscount(20));
console.log(p3.name, p3.applyDiscount(50));
