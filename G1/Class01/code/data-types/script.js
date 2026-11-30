console.log("================ PRIMITIVE DATA TYPES ================");
// Every value in JavaScript has a type
// Primitive types for today: String, Number, Boolean, Undefined, Null
// We check the type of a value with the *typeof* operator

console.log("")
console.log("=========== String ===========")
// string in a nutshell => text, always inside quotes

let singleQuoteString = 'Hello Students !';
let doubleQuoteString = "Hello Students !";

console.log(singleQuoteString);
console.log(doubleQuoteString);

console.log(typeof singleQuoteString); // string
console.log(typeof doubleQuoteString); // string


console.log("")
console.log("=========== Number ===========")
// whole, decimal and negative numbers => all of them are type number 

let wholeNumber = 5;
let decimalNumber = 2.5;
let negativeNumber = -10;

console.log(typeof wholeNumber) // number 
console.log(typeof decimalNumber) // number
console.log(typeof negativeNumber) // number

let numericString = "25";
console.log(typeof numericString); // string


console.log("")
console.log("=========== Boolean ===========")
// only two possible values: true or false *
// used for yes/no questions (is the user logged in? is the number positive?)

let isLoggedIn = true;
let isAdmin = false;
console.log(isLoggedIn);
console.log(typeof isLoggedIn);
console.log(typeof "true"); // string


console.log("")
console.log("=========== Undefined ===========")
// A variable that is declared but NOT initialized has the value undefined 
// it happens without our intention => we don't assign it
let nothing;
console.log(nothing);


console.log("")
console.log("=========== Null ===========")
// We assign null INTENTIONALLY => "this variable is empty on purpose"
let emptyValue = null;
console.log(emptyValue);

// ===> Undefined vs Null
// both mean "no value", but:
// undefined => no value YET (JavaScript sets it)
// null      => empty ON PURPOSE (we set it)


console.log("")
console.log("=========== VALUE IS THE TYPE ===========")
// Variables in JavaScript are untyped => the VALUE decides the type

// The same variable can hold different types during the program 
// Note: This is BAD practice !!!
let message = "Hello from Avenga!";
console.log(typeof message); // string
message = 20;
console.log(typeof message); // number
message = true;
console.log(typeof message); // boolean


console.log("")
console.log("=========== STRING TO NUMBER ===========")
// Sometimes we have a number "trapped" inside a string (example: input from the user)
// parseInt() takes the whole number out of the string 

let textNumber = "25";
console.log(typeof textNumber); // string

let parsedNumber = parseInt(textNumber);
console.log(parsedNumber);
console.log(typeof parsedNumber);

// parseInt() removes the decimals, parseFloat() keeps them
console.log(parseInt("2.75")); // 2
console.log(parseFloat("2.75")); // 2.75