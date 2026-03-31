//nested objects

let student = {
    name : "Pranav",
    age : 18,
    course : "BTECH",
    address : {
    city : "Samana",
    state: "Punjab"
    }
};

let {name,age, address: {city,state}} = student;
console.log(name);
console.log(age);
console.log(city);
console.log(state);