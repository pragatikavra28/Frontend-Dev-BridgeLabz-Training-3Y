"use strict";

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(`${this.name} is working in ${this.department}`);
    }
}

class Manager extends Employee {
    work() {
        console.log(`${this.name} is managing the ${this.department} team.`);
    }
}

// Testing
const e1 = new Employee("Aman", "IT");
const m1 = new Manager("Riya", "HR");

e1.work();
m1.work(); // overridden → runtime polymorphism
