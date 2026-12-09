//global scope
//variables and functions declared outside any function or block have global scope
//they can be accessed from anywhere in the code
let globalNumber = 2000;
const pi = 3.14; //constant - we cannot change its value

function printGlobalNumber(){
    console.log(globalNumber);
}

printGlobalNumber();

function localScopeExample(){
    let localNumber = 1000;
    console.log("Within the function: " + localNumber);
}

localScopeExample();
// console.log(localNumber); - outside of the function localNumber is not defined - this will cause an error

let sum; //we declare this sum variable in the global scope

if(5 > 8){
    sum = 5; //we can access the sum variable and change its value in this block
}else{
    let ifElseNumber = 1;
    sum = 3;
}

console.log("Sum is: "+  sum);
// console.log("Number: " + ifElseNumber); - this does not exist out of its block where it was declared

function sumNumbers(a, b){
    //sum2 is a local scope variable
    let sum2 = a + b;
    return sum2;
}

// console.log(sum2); //error
//result is in the global scope
let result = sumNumbers(1,2);
console.log(result);

//the param a exists only in the scope of its function
// console.log(a); //error

let res = 20; //global scope
function printResult(){
    res = 50;
    console.log("Result inside the function is: " + res);
}

console.log("Before calling the function " + res);//20
printResult();
console.log("After calling the function " + res); //50

let message = "hello world";//this is a global scope variable
function messages(){
    let message = "hello G1"; //this is a local scope
    console.log(message); //this will access the local variable and will print out Hello G1
}

console.log(message); //this will access the global variable and print Hello World
messages();
console.log(message); //this will access the global variable and print Hello World


let message2 = "hello world";
function messages2(){
    message2 = "hello G1";
}

console.log(message2); //hello world (we haven't called the function yet)
messages2(); //this will access the global variable messages2 and will change its value
console.log(message2); //hello G1 - the value was changed in the function
message2 = "hello world again";
console.log(message2); //hello world again
messages2(); //change the value again
console.log(message2); //hello G1


let exampleVariable = 3;
function outerFunction(){
    let outerFunctionVariable = "I am from the outer function";

    //avoid declaring functions inside functions - demo purposes only 
    function innerFunction(){
       exampleVariable = 5; //inner function can access and change the value of outer varibles
       let innerFunctionVariable = "I am from the inner function";
       console.log(innerFunctionVariable);
       console.log(outerFunctionVariable);
       console.log(exampleVariable);
    }

    console.log(outerFunctionVariable); //this is okay
    //console.log(innerFunctionVariable); //error
    innerFunction();
}

//innerFunction(); //error - innerFunction exists only in the scope of outerFunction where it was declared
// console.log(outerFunctionVariable); //error - it only exists in the scope of outerFunction where it was decalred
//console.log(innerFunctionVariable); //error