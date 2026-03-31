let array1 = [1,[2,3],4];
let array2 = [7,8,[9,10]];
let [once,[twice,thrice],fourthh] = array1;
let [fifthh, sixthh,[seventhh, eighth]] = array2;

let final = [once, twice, thrice, fourthh, fifthh, sixthh, seventhh, eighth];
console.log(final);


let array11 = [1,2,3,4];
let array22 = [5,6,7,8];

const [i,j,k,l] = array11;
const [m,n,o,p] = array22;

const result = [i*m,j*n,k*o,l*p];
console.log(result);


const resultt = [once*fifthh, [twice*sixthh, thrice*seventhh], fourthh*eighth];
console.log(resultt);