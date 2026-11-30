console.log("============ VARIABLES ============")
// named "box" in memory where we store a value

console.log("======== Declaration and Initialization ========");
// Two steps required: Declare and Initialize
// 1) Declaration 
let number;
// 2) Initialization
number = 10;
console.log(number);

// Declaration & Initialization => most common way
let age = 30;
console.log(age); // 30

// The value can be changed at any time (that's why it's called VARIABLE)
age = 40;
console.log(age) // 40

// let age = 99; // SyntaxError: Identifier 'age' has already been declared


console.log("")
console.log("========= Naming rules =========")

let firstName = "Bob";
console.log(firstName); // Bob

// SyntaxError:
// let first name = "Bob";
// let 1stName = "Bob";
// let if = 10;

// Naming convention in JavaScript => camelCase 
// first word lowercase, every next word starts with a capital letter
let numberOfStudents = 13;

let x = 25; // works, but what is x ??
// TIP: Write descriptive names !!!

// Variable names are case-sensitive
let city = "Skopje";
let City = "Bitola";
console.log(city); // Skopje
console.log(City); // Bitola


console.log("");
console.log("========= var vs let =========");
// var => the older way (before 2015), you'll still see it in old code and tutorials
// let => the modern way => WE USE *let*

var oldNumber = 1;
let newNumber = 2;

// var allows declaring the same variable twice => easy to overwrite something by mistake
var oldNumber = 100; // no error !
// let newNumber = 1000; // error !


console.log("");
console.log("======== Global vs Local variables ========");
// Global variable => declared outside of any block { } => accessible everywhere
let globalMessage = "I am global";

{
    // Local variable => declared inside a block { } => accessible ONLY inside that block *
    let localMessage = "I am local.";
    console.log(globalMessage); // I am global
    console.log(localMessage); // I am local
}

console.log(globalMessage);
// console.log(localMessage); // ReferenceError: localMessage is not defined
