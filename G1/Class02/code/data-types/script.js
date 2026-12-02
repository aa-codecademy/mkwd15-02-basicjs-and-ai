console.log("================= STRINGS =================");
// string in a nutshell => text

// ===> using single quotes
let singleQuotesString = 'This is a string with SINGLE quotes.';

// ===> using double quotes
let doubleQuotesString = "This is a string with DOUBLE quotes.";

// ===> using backticks (template literals)
let backticksString = `This is a string with backticks (template literals)`;


console.log("======== Combining strings ========");
// ===> using the '+' operator (Concatenation)

let firstName = "Bob";
console.log("First name:" + " " + firstName);

let bobDetails = firstName + " is " + 30 + " years old";
console.log(bobDetails);

console.log(2 + 2); // 4
// when we concatenate number and string the number is automatically converted to string
console.log(2 + "2"); // "22"
console.log(10 + "2"); // "102"

let lastName = "Bobsky";

let fullName = "Full name: " + firstName + " " + lastName;
console.log(fullName);

fullName = `Full name: ${firstName} ${lastName}`;
// fullName = "Full name: ${firstName} ${lastName}";
console.log(fullName);


console.log("======== Quotes within strings ========");
// let sentence = 'This isn't possible'; // ERROR
let sentence1 = "This isn't hard";
let sentence2 = 'John said: "Hey there!"';
// we can escape character using backslash '\'
let sentence3 = '\'TO BE\' OR \'NOT TO BE\'';
let sentence4 = `"${sentence3}", the 'question' is now`;


console.log("");
console.log("================ NON-VALUE VALUES ================");


// undefined
// Typically occures unintentionally * 
// It's the default value of uninitialized variables in JavaScript.
// let undefinedVariable = undefined; // OVA NIKAKO
let undefinedVariable;
console.log(undefinedVariable); // undefined

// null
// We intentionally assign it to a variable *
// It is explicitly assigned to a variable to indicate that the variable intentionally holds no value or an empty value
let emptyValue = null;
console.log(emptyValue);


console.log("");
console.log("================ SPECIAL NUMBERS ================");

console.log("====== NaN ======"); // Not a Number
// It is a result of an operation that cannot produce a valid numerical result.
console.log(typeof NaN); // number

let result = 100 / "deset";
result = 100 / undefined;
console.log(result); // NaN
console.log(typeof result); // number

// Ways to check whether a value is NaN
let isResultNaN = Number.isNaN(result);
console.log(isResultNaN);


console.log("========= Infinities =========");

console.log(100 / 0); // Infinity
console.log(-100 / 0); // -Infinity
console.log(typeof Infinity);
