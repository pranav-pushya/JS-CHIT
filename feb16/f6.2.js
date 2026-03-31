function sum(n) {
    if (n===1) return 1;
    return n+ sum(n-1);
}

let num = parseInt(prompt("Enter a no : "));
console.log("Sum = ",sum(num));