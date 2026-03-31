function fibonacci(n){
    if (n===0) return 0;
    if (n===1) return 1;
    
    return fibonacci(n-1) + fibonacci(n-2);
}
let num = parseInt(prompt("Enter a number:"));
console.log("Fibonacci Series:");
for (let i =0; i< num; i++){
    console.log(fibonacci(i));
}