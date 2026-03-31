let age = Number(prompt("Enter your age:"));

let income = Number(prompt("Enter your annual income:"));

let loan = 0;

if (age > 18 && income === 300000) {

    loan = income * 0.10;

    console.log("Eligible for loan");

    console.log("Calculation: 10% of " + income + "=" + loan);}

else if (age > 24 && income === 600000) {

    loan = income * 0.10;

    console.log("Eligible for loan");

    console.log("Calculation: 10% of + income" + "=" + loan);

}

else if (age > 30 && income >= 1200000) {

loan = income * 0.20;

console.log("Eligible for loan");

console.log("Calculation: 20% of + income" + " = " + loan);

}

else {

console.log("You are not eligible for loan");

}