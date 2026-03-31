// filter fnc is use to filter elements based on conditions 

let nums = [1,2,3,4,5,6];
let evenNums = nums.filter(function (num) {
    return num % 2 === 0;
});

console.log(evenNums)