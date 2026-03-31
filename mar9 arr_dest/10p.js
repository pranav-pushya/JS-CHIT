let arr1 = [1,[2,3],[4]];
let arr2 = [7,8,[9,10]];

let combined = [...arr1, ...arr2];
let [a ,[b,c],[d],e,f,[g,h]] = combined;

console.log(a,b,c,d,e,f,g,h);