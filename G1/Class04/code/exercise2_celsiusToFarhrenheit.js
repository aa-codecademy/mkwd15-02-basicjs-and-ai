function convertCelsiusToFahrenheit(celsius){
    //parsing and validation
    const value = Number(celsius);
    if(isNaN(value)){
        return "Invalid input, please provide a numberic value";
    }

    return value * 1.8 + 32;
}

// function convertCelsiusToFahrenheit(celsius){
//     return celsius * 1.8 + 32;
// }

function convertFahrenheitToCelsius(fahrenheit){
    let celsius = 5 / 9 * (fahrenheit - 32);
    return celsius;
}

let fahrenheit = convertCelsiusToFahrenheit(0);
console.log(fahrenheit);

console.log(convertFahrenheitToCelsius(0)); //we can call the function directly in console.log and it will directly print out the returned value