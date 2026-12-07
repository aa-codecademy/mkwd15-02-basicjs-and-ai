//we use the keyword function to declare a function
//sayHello is the name of the function
function sayHello() {
    console.log("Hello G1!");
} //this function won't be executed unless we call it

//calling the function - we use the function name
sayHello(); //this will print Hello G1!

function addNumbers(number1, number2) {
    console.log(number1 + number2);
}

//we need to call the function
addNumbers(5, 10);
addNumbers(20, 30);
addNumbers(-5, 4);

//studentName - parameter - this is a placeholder for a value that will be passed through when the function is called
function greetStudent(studentName) {
    console.log(`Hello ${studentName}, welcome to the class!`);
}

greetStudent("Petko");
greetStudent("Trajko");

function multiplyNumbers(x, y) {
    return x * y;
}

multiplyNumbers(4,5); //nothing happens, the function is called and executed, but we are not "storing" the result anywhere so we cannot use it

let result = multiplyNumbers(4,5); //here, the returned value is stored in our variable result
console.log(result); //here we can use our variable result and print out the result
let result2 = result / 2;
console.log(result2);
let result3 = multiplyNumbers(result, 2); //we can use our variable however we need it
console.log(result3);

function sayHelloToStudent(studentName){
    return `Hello ${studentName}`;
    console.log("This line will never be executed");
}

let student = sayHelloToStudent("Petko");
console.log(student);

function getNumberStats(number){
    //inside of the body of a function we can write any valid JS code
    if(number === 0){
        return "The number is zero";
    }else if(number > 0){
        return "The number is positive";
    }else{
        return "The number is negative";
    }
}

let zeroStats = getNumberStats(0);
console.log(zeroStats);
let positiveStats = getNumberStats(5);
console.log(positiveStats);
let negativeStats = getNumberStats(-5);
console.log(negativeStats);

function getNumberStatsAnotherWay(number){
    if(number === 0){
        //if it reaches this point, we know the number is zero - it will return zero and the function will end
        return "The number is zero";
    }

    //this if will only be reached if the number is not zero - otherwise if the number is zero it would return on line 69 and end the function
    if(number > 0){
        //if it reaches this point, we know the number is positive - it will return and the function will end
        return "The number is positive";
    }

    //if it reaches this line - that means that none of the previous if checks were true - so we know the number is negative
    //if the number was zero, the first if would have returned, if the number is positive the second if would have returned
    return "The number is negative";

}


let zeroStats2 = getNumberStatsAnotherWay(0);
console.log(zeroStats2);
let positiveStats2 = getNumberStatsAnotherWay(5);
console.log(positiveStats2);
let negativeStats2 = getNumberStatsAnotherWay(-5);
console.log(negativeStats2);

//parameters mismatch
function logNumbers(num1, num2, num3){
    console.log(num1 + " " + num2 + " " + num3);
}

logNumbers(); //expects 3 params, we sent 0 so all params have the value undefined
logNumbers(1); //expects 3 params, we only sent one, the first one num1 will have value 1, the rest will be undefined
logNumbers(1,2); //expects 3 params, we only sent two, the first one num1 will have value 1, num2 will have value 2, num3 will be undefined
logNumbers(1,2,3); //we sent all 3 params
logNumbers(1,2,3,4); //the fourth one is extra, so it "ignores" it

//default values
function logData(data1, data2, data3 = "Default value"){
    console.log(data1 + " " + data2 + " " + data3);
}

logData("A", "B", "C"); //we send all three params - all the params are provided - no default value is used
logData();
logData("A", "B"); //for data3 it will use its default value, we provided data1 and data2 only

console.log("==============Build-in functions in JS================");
console.log();
console.log("This is a build in function");
prompt("Please enter your name:");
alert("This is an alert message!");
parseInt("123");
parseFloat("12.34");
isNaN("hello");
Number("123");
String(123);
Boolean(1);