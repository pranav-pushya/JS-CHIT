const array = [5,6,10,15];
array.sort((a,b)=> a-b);

const [min,,,max] = array;
console.log(min);
console.log(max);