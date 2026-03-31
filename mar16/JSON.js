/**
 * * a Shallow copy creates a new object instance but only copies the values of top-level properties and share the same reference.
 * *in the same way, a deep copy creates a new object and recursively copies all nested objects and arrays so that new object is completely independent of the original.
 */
 
const original = {a:1,b:{ c: 21} }; 
const shallowCopy = {...original};
shallowCopy.a = 3;
shallowCopy.b.c = 5; 
console.log(original.a); 
console.log(original.b.c);