let obj1 = {
    name : "Pranav",
    greet: function () {
        console.log("Hello from", this.name);
    } 
};

let obj2 = {
    name : "Nandita"
};

obj1.greet();
obj2.greet = obj1.greet;
obj2.greet();

let greetFunc = obj1.greet;
greetFunc();