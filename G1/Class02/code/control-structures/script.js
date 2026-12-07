
console.log("============= CONTROL STRUCTURES =======================");
// 1) Conditional Statements
// 2) Switch Statement
// 3) Looping Structures
// Purpose: Control the flow of a program *

console.log("");
console.log("================ CONDITIONAL STATEMENTS ================");

let num = 10;

// Example: Program to check number stats (positive, negative or zero)

console.log("========= IF statement =========");
// Base syntax
// if (boolean statement) {
//    code block...
//    code goes here
// }

if (true) {
    console.log("Hello from if block");
}
if (false) {
    console.log("This won't be printed");
}

if (num > 0) {
    console.log(`The number ${num} is positive`)
}


console.log("========= ELSE statement =========");
// must come after if or else if statements
// else { // won't work like this
// }
num = -5;
if (num > 0) {
    console.log(`The number ${num} is positive`)
} else {
    console.log(`The number ${num} is NOT positive`)
}


console.log("========= ELSE IF statement =========");
// must come after if statement
// else if() {} // won't work like this

if (num > 0) {
    console.log(`The number ${num} is positive`);
} else if (num < 0) {
    console.log(`The number ${num} is negative`);
} else {
    console.log(`The number is zero`);
}

console.log("");
console.log("Bye bye !");


console.log("");
console.log("================ GETTING AN INPUT ================");
// Everything you get from the screen is of type STRING !!!!!
// The prompt() function can be used to ask the user for input

let input = prompt("Enter a number");
// if we click Cancel the value of the input is null
console.log(input);
console.log(typeof input);

let parsedNumber = parseInt(input);
console.log(parsedNumber);
console.log(typeof parsedNumber);

if (Number.isNaN(parsedNumber)) {
    console.log("You've entered an invalid number!");
} else {
    console.log(`Parsed number value: ${parsedNumber}`)
}