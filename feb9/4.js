// Reverse of a number
let num=1234321;
let rev=0;
let temp=num;
while(num>0){
    rev=rev*10+(num%10);
    num=Math.floor(num/10);
}
console.log(rev);
if (rev==temp){
    console.log("PALINDROME");
}
else{
    console.log("NOT A PALINDROME");
}