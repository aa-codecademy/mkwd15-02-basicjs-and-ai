function digitsInNumber(number){
    console.log(number);
    while(number > 0){
        console.log("digit: " + number%10); //this way we get the remaining part when we divide by 10 - the last digit is always the remaining part (for ex. 2345 -> 2345%10 we get 234 as a whole part and the 5 is the remaining part)
        number = parseInt(number/10); //this way we get the whole part without the last digit (2345/10 = 234.5 - but with parse int we get the whole number -> 234)
        console.log(number);
    }
}


digitsInNumber(432153523);
digitsInNumber(1234);


let input = prompt("Please enter a number");
let number = Number(input);
digitsInNumber(number);