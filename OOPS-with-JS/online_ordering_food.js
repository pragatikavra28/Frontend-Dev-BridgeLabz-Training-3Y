"use strict";

const menu = {
    pizza: 200,
    burger: 120,
    fries: 80,
    pasta: 150
};

function calculateBill(orderItems) {
    try {
        const prices = orderItems.map(item => {
            if (!menu[item]) {
                throw new Error(`Item '${item}' not found in menu`);
            }
            return menu[item];
        });

        const total = prices.reduce((sum, p) => sum + p, 0);
        console.log("Total Bill:", total);
    } catch (err) {
        console.log("Error:", err.message);
    }
}

// Testing
calculateBill(["pizza", "fries"]);
calculateBill(["burger", "icecream"]); // throws error
