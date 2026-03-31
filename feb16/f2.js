function sumALL() {
    let sum = 0;
    for (let i = 0; i < arguments.length; i++) {
        sum += arguments[i];
        
    }
    console.log(sum);
    return sum;
}

let x = sumALL(1,123,147,159,753,52)