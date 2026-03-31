// arrow function provide a shorter synatx for writing functions in js

// square
let square = n => n*n;
console.log(square(5));

// square root
let squareRoot = n => Math.sqrt(n);
console.log(squareRoot(25));

// const sqrt = Math.sqrt;  
// console.log(sqrt(49));

// let squareRoot = n => {
//     if (n < 0) return "Invalid input";
//     return Math.sqrt(n);
// };

// console.log(squareRoot(16));  // 4
// console.log(squareRoot(-4));  // Invalid input
