// reduce fnc is ude to reduce array to a single value it takes accumulater and the current value

let nums = [12,45,7,89,23];
let max = nums.reduce(function (acc,curr) {
    return curr > acc ? curr : acc;
});

console.log(max);