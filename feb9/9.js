let arr = [10,45,22,89];
let max = arr[0];

for (let val of arr){
    if (val > max) max = val;
}

console.log("Max =",max)