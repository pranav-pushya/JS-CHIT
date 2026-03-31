let a = Number(prompt("Enter first number: "))
let b = Number(prompt("Enter second number: "))
let c = Number(prompt("Enter third number: "))
let d = Number(prompt("Enter second number: "))

(a <= b && a<=c && a<=d && alert("Smallest number is" + a)) ||
(b <= a && b<=c && b<=d && alert("Smallest number is" + b)) ||
(c <= a && c<=b && c<=d && alert("Smallest number is" + c)) ||
(d <= a && d<=b && d<=c && alert("Smallest number is" + d));