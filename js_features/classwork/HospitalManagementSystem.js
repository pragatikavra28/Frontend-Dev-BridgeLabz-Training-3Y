
// ABSTRACT CLASS: Payable
class Payable {
    constructor() {
        if (new.target === Payable) {
            throw new Error("Cannot instantiate abstract class Payable directly.");
        }
    }

    // Abstract method (must be overridden)
    calculateBill() {
        throw new Error("calculateBill() must be implemented in subclass");
    }
}

// ----------------------------
// PARENT CLASS: Patient
// ----------------------------
class Patient extends Payable {
    constructor(patientId, name, age) {
        super(); // calling Payable constructor
        this.patientId = patientId;
        this.name = name;
        this.age = age;
    }

    displayDetails() {
        console.log(`Patient ID: ${this.patientId}`);
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
    }
}

// ----------------------------
// SUBCLASS: Inpatient
// ----------------------------
class Inpatient extends Patient {
    constructor(patientId, name, age, roomType, daysAdmitted, dailyCharge) {
        super(patientId, name, age);
        this.roomType = roomType;
        this.daysAdmitted = daysAdmitted;
        this.dailyCharge = dailyCharge;
    }

    calculateBill() {
        return this.daysAdmitted * this.dailyCharge;
    }

    displayDetails() {
        super.displayDetails();
        console.log(`Room Type: ${this.roomType}`);
        console.log(`Days Admitted: ${this.daysAdmitted}`);
        console.log(`Daily Charge: ₹${this.dailyCharge}`);
        console.log(`Total Bill: ₹${this.calculateBill()}`);
    }
}

// ----------------------------
// SUBCLASS: Outpatient
// ----------------------------
class Outpatient extends Patient {
    constructor(patientId, name, age, consultationFee, testsCharges) {
        super(patientId, name, age);
        this.consultationFee = consultationFee;
        this.testsCharges = testsCharges;
    }

    calculateBill() {
        return this.consultationFee + this.testsCharges;
    }

    displayDetails() {
        super.displayDetails();
        console.log(`Consultation Fee: ₹${this.consultationFee}`);
        console.log(`Tests Charges: ₹${this.testsCharges}`);
        console.log(`Total Bill: ₹${this.calculateBill()}`);
    }
}

// ----------------------------
// DEMO / TESTING
// ----------------------------

// Inpatient Object Example
const inpatient1 = new Inpatient(
    101,
    "Amit Sharma",
    45,
    "Private",
    5,
    2000
);

console.log("----- Inpatient Details -----");
inpatient1.displayDetails();

console.log("\n");

// Outpatient Object Example
const outpatient1 = new Outpatient(
    202,
    "Priya Verma",
    29,
    500,
    1200
);

console.log("----- Outpatient Details -----");
outpatient1.displayDetails();
