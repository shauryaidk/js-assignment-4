let base = parseFloat(prompt("Enter base:"));
let distance = parseFloat(prompt("Enter distance:"));
let minutesLate = parseFloat(prompt("Enter minutesLate:"));
let seed = parseInt(prompt("Enter seed:"));

let fare = base + (7 * distance);

if (minutesLate > 15) {
    fare = fare + 20;
}

if (distance > 10) {
    let extraCharge = fare * 0.10;
    fare = fare + extraCharge;
}

if (seed % 2 != 0) {
    fare = fare - seed;
} else {
    fare = fare + seed;
}

let dividedFare = fare / 5;
let roundedFare = Math.ceil(dividedFare);
fare = roundedFare * 5;

alert(fare);