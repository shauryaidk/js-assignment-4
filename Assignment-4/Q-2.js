let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let current = N;

for (let i = 0; i < 3; i++) {
    if (current % 2 == 0) {
        current = parseInt(current / 2) + seed;
    } else {
        current = (current * 3) - seed;
    }
}

let isThreeDigit = false;
if (current >= 100 && current <= 999) {
    isThreeDigit = true;
}

let strCurrent = current.toString();
let middleDigit = "";

if (strCurrent.length == 3) {
    middleDigit = strCurrent[1];
}

if (isThreeDigit == true && middleDigit == seed.toString()) {
    alert("YES, " + current);
} else {
    alert("NO");
}