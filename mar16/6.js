let product = {
    id: 201,
    name: "Mobile",
    price: 25000,
    details: {
        brand: "Samnsung",
        warranty: "1 Year",
    }
};
let result = JSON.stringify(product, null, 4);
console.log(result);