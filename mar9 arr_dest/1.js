/**  Array destructuring: 

* * It provides a more efficient way to extract and use data compared to accessing each element by its index
* * The key features of array destructuring are to skip values
* * Second property is you can assign default values to variables which will be used if the corresponding array element is missing or undefined
* * Third property is - It can use rest parameter
    The rest parameter can be used to collect all remaining elements of an array into a new array
    It must be the last element in destructuring pattern
* * Fourth property -  It can swap variables without the need of temporary variable */


/** 1 */ 
const fruits = ["Mango","Orange","Apple"];
const [fruit1, fruit2, fruit3] = fruits;
console.log(fruit1);
console.log(fruit2);
console.log(fruit3);