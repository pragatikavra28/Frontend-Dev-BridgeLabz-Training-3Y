"use strict";

class BankAccount {
    #balance = 0;

    deposit(amount) {
        this.#balance += amount;
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            throw new Error("Insufficient Balance");
        }
        this.#balance -= amount;
    }

    getBalance() {
        return this.#balance;
    }
}

// Testing
const acc = new BankAccount();

acc.deposit(5000);
console.log("Balance:", acc.getBalance());

try {
    acc.withdraw(7000);
} catch (err) {
    console.log("Error:", err.message);
}
