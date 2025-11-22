"use strict";

class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle) {
        super(name, rating);
        this.vehicle = vehicle;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.from = fromLocation;
        this.to = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance <= 0 || !this.distance) {
            throw new Error("Invalid distance!");
        }
        return this.distance * 12; // ₹12 per km
    }
}

// Testing
try {
    const trip1 = new Trip("Delhi", "Noida", 15);
    console.log("Fare:", trip1.calculateFare());
} catch (err) {
    console.log(err.message);
}

try {
    const trip2 = new Trip("Delhi", "Gurgaon", -5);
    console.log(trip2.calculateFare());
} catch (err) {
    console.log("Error:", err.message);
}
