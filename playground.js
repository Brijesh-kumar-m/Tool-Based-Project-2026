// Traditional function declaration
function add(a, b) {
    return a + b;
}

console.log(add(5, 10)); // Output: 15

// Arrow function expression
const addArrow = (a, b) => a + b;
console.log("addArrow():", addArrow(20, 10)); // Output: 30

// Function with single parameter
const name = (x) => x * x;
console.log("name():", name(5)); // Output: 25

// Function with multiple parameters and block body
const greeting = (name = 'Guest') => {
  //multiple statements
  //let is a keyword to create a local variable

  let message = `welcome to playground.js`
  return `Hello, ${message}! ${name}. Enjoy!`
};
console.log("greeting():", greeting("Rohit")); 
console.log(greeting()); 

//one-line arrow function (square ()) to return square of given argument
function square(a, b) {
  return a * b;
}
console.log("square():", square(4, 5)); // Output: 20

//Arrow function and array methods
const numbers = []
const list = [1, 2, 3, 4, 5];
console.log('numbers;', ${numbers});
console.log('list:', ${list});
console.log('list[2]:',${list[2]}); // Output: 3

//method of array  object in javascript
list.push(6); // Adding element to the end of the array
console.log('after appending, list:', ${list});
list.pop(); // Removing the last element from the array
console.log('after popping, list:', ${list});

//using map() in list to create a new array with each element doubled

let doubled = list.map(
  n => n * 2
)
console.log('doubled: ${doubled}')

//write an arrow function to check whether the given age is adult or minor using ternary operator
function chechAge(age) {
  return age >= 10;
}
