let a = parseFloat(prompt("Enter first number:"));
let b = parseFloat(prompt("Enter second number:"));
let c = parseFloat(prompt("Enter third number:"));
let d = parseFloat(prompt("Enter fourth number:"));
let e = parseFloat(prompt("Enter fifth number:"));

let greatest = (a>b && a>c && a>d && a>e && a) ||
              (b>a && b>c && b>d && b>e && b) ||
              (c>a && c>b && c>d && c>e && c) ||
              (d>a && d>b && d>c && d>e && d) ||
              (e>a && e>b && e>c && e>d && e);


let addition = a + b + c + d + e;
let sub = a - b - c - d - e;
let mult = a * b * c * d * e;
let div = a / b / c / d / e;
            
alert("The greatest number is: " + greatest);
console.log("The greatest number is: " + greatest);
alert("The sum is: " + addition);
console.log("The sum is: " + addition);
alert("The difference is: " + sub);
console.log("The difference is: " + sub);
alert("The product is: " + mult);
console.log("The product is: " + mult);
alert("The quotient is: " + div);
console.log("The quotient is: " + div);