console.log("================= STRINGS =================");

// ===> using single quotes
let singleQuotesString = 'This is a string with SINGLE quotes.';

// ===> using double quotes
let doubleQuotesString = "This is a string with DOUBLE quotes.";

// ===> using backticks
let backticksString = `This is a string with backticks (template literals)`;


console.log("======== Combining strings ========");

let firstName = "Bob";
console.log("First name:" + " " + firstName);

let bobDetails = firstName + " is " + 30 + " years old";
console.log(bobDetails);

console.log(2 + 2); // 4
console.log(2 + "2"); // "22"
console.log(10 + "2"); // "102"

let lastName = "Bobsky";

let fullName = "Full name: " + firstName + " " + lastName;
console.log(fullName);

fullName = `Full name: ${firstName} ${lastName}`;
// fullName = "Full name: ${firstName} ${lastName}";
console.log(fullName);


// let sentence = 'This isn't possible'; // ERROR
let sentence1 = "This isn't hard";
let sentence2 = 'John said: "Hey there!"';
let sentence3 = '\'TO BE\' OR \'NOT TO BE\'';
let sentence4 = `"${sentence3}", the 'question' is now`;


console.log("");
console.log("================ NON-VALUE VALUES ================");

// undefined

// let undefinedVariable = undefined; // OVA NIKAKO
let undefinedVariable;
console.log(undefinedVariable); // undefined

// null
let emptyValue = null;
console.log(emptyValue);


console.log("");
console.log("================ SPECIAL NUMBERS ================");

console.log("====== NaN ======"); // Not a Number
console.log(typeof NaN);

let result = 100 / "deset";
result = 100 / undefined;
console.log(result);
console.log(typeof result);

let isResultNaN = Number.isNaN(result);
console.log(isResultNaN);


console.log("========= Infinities =========");

console.log(100 / 0); // Infinity
console.log(-100 / 0); // -Infinity
console.log(typeof Infinity);



