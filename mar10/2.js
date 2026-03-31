let student = {
    name : "Pranav",
    age : 18,
    course : "BTECH",
    city : "Samana"
};

let {name,age, ...others} = student;
console.log(name);
console.log(age);
console.log(others);