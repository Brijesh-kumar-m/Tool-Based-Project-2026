//this is math module which will export some functions to be used in other modules
import { add, subtract, PI } from "./math.js";
import fetchUser from "./user.js"; //importing default export from user.js
//import { subtract } from "./math.js";
//console is an object
//log is function to print an your console
console.log(add(10, 3));
console.log('add result: ${add(15, 6)}');
console.log(`subtract result: ${subtract(10, 5)}`);
//formatting string using template literals
console.log(`PI value: ${PI}`);
//console.log(`getUser result: ${fetchUser()}`);
console.log('getUser():', fetchUser());