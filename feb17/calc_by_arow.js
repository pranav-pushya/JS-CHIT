let num1 = parseFloat(prompt("Enter first num : "));
let num2 = parseFloat(prompt("Enter second num : "));
let add = (a,b) => a+b;
let substract = (a,b) => a-b;
let product = (a,b) => a*b;
let divide = (a,b) => b !==0 ? a/b: "Cannot divide 0";

let result;
switch (operator) {
    case "+":
        result = add(num1,num2);
        break;
    case "-":
        result = substract(num1,num2);
        break;
    case "*":
        result = product(num1,num2);
        break;
    case "/":
        result = divide(num1,num2);
        break;

    default:
        console.log("Enter a valid operator ")
        break;
}

console.log("Result is = ",result)