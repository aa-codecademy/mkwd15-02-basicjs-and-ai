console.log("================ ARITHMETIC OPERATORS ================");

let num1 = 10;
let num2 = 3;

// the operation executes inside console.log and we see the result
console.log(num1 + num2); // 13 => addition
console.log(num1 - num2); // 7 => subtraction
console.log(num1 * num2); // 30 => multiplication
console.log(num1 / num2); // 3.33333 => division
console.log(num1 % num2); // 1
// % => modulus
// the remainder of division
// Explenation: 10 / 3 = 3 and remainder 1 => 10 % 3 = 1

// the operation executes, the result is STORED in a variable, then we show it 
let sum = num1 + num2;
console.log(sum);

console.log(2 + 3 * 4);


console.log("================ INCREMENT & DECREMENT ================");

let counter = 1;
console.log(counter); // 1
// counter = counter + 1;
counter++;
console.log(counter); // 2
// counter = counter + 1;
counter++;
console.log(counter); // 3
// counter = counter - 1;
counter--;
console.log(counter); // 2

// increment by 2
// counter = counter + 2;
counter += 2;
// counter = counter * 3;
counter *= 3;


console.log("================ COMPARISON OPERATORS ================");
// Comparison operators ALWAYS result in a boolean value (true or false)

console.log(2 > 5); // false
console.log(2 < 5); // true
console.log(2 <= 5); // true
console.log(2 >= 5); // false
console.log(2 != 5); // true


console.log("====== Equality Comparison ======");
// =   => assignment operator, puts a value in a variable (NOT a comparison!)
// ==  => equality, compares only the VALUE
// === => strict equality, compares VALUE and TYPE (used in most cases*)

// console.log(2 = 2); // ERROR !
console.log(2 == "2"); // true
console.log(2 === "2"); // false
console.log(2 === 2); // true


