function product(n){
    if (n===1) return 1;
    
    return n * product(n-1);
}
let num = parseInt(prompt("Enter a number:"));
console.log("Factorial =", product(num));