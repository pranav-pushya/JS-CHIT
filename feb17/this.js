//lexical this keyword in javascript means that function this value is determined by the surrounding scope where it is defined .this keyword used in arrow functions

let person = {
    name : "Pranav",

    normalFunction : function () {
        console.log("Normal: ",this.name);

    },

    arrowFunction: () => {
        console.log("Arrow: ",this.name);
    }
};

person.normalFunction();
person.arrowFunction();