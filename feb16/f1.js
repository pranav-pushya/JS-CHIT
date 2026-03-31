let a,b,c,d,e,f;
a=parseInt(prompt("Enter first number: "));
b=parseInt(prompt("Enter second number: "));
c=parseInt(prompt("Enter third number: "));
d=parseInt(prompt("Enter forth number: "));
e=parseInt(prompt("Enter fifth number: "));
f=parseInt(prompt("Enter sixth number: "));

function FindSum() {
    let sum =a+b+c+d+e+f;
    console.log("Sum = ",sum);
}

function FindProduct() {
    let product = a*b*c*d*e*f;
    console.log("Product = ",product);
}

FindSum()
FindProduct()