function sum(number1, number2) {
    // let result = number1 + number2;
    // return result;

    return number1 + number2;
}

let resultSum = sum(1, 2);
console.log(resultSum);

function subtract(number1, number2) {
    return number1 - number2;
}

let resultSubtract = subtract(5, 3);
console.log(resultSubtract);

function multiply(number1, number2) {
    return number1 * number2;
}

let resultMul = multiply(3, 5);
console.log(resultMul);

function divide(number1, number2) {
    if (number2 === 0) {
        return "Invalid value, cannot divide with 0";
    }
    return number1 / number2;
}

let resultDiv = divide(10, 2);
console.log(resultDiv);

//combine all the operations into one single function
function calculate(number1, number2, operator) {
    number1 = Number(number1);
    number2 = Number(number2);

    if (isNaN(number1) || isNaN(number2)) {
        return "Please enter valid numbers";
    }

    switch (operator) {
        case '+':
            return number1 + number2;
        case '-':
            return number1 - number2;
        case '*':
            return number1 * number2;
        case '/':
            return number1 / number2;
        case '%':
            return number1 % number2;
        default:
            return "Invalid operator";
    }
}

console.log(calculate(6, 3, '+')); //output - 9
console.log(calculate(6, 3, '-')); //output - 3
console.log(calculate(6, 3, '*')); //output - 18