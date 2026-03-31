let i =1;
let esum=0;
let osum=0;

while (i <=10) {
    if (i%2 == 0) {
        esum +=1;
    } else {
        osum += 1;
    }
    i++;
}

console.log("Sum of EVEN = ",esum);
console.log("Sum of ODD = ",osum);