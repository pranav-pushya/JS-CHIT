let arr = [10,45,22,89];
let min = arr[0];

for (let val of arr){
    if (val < min) min = val;
}

console.log("Min =",min)