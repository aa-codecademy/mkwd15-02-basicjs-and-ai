let switchVariable = "value 3";

if (switchVariable === "value 1") {
    console.log("The value is 1");
}
else if (switchVariable === "value 2") {
    console.log("The value is 2");
}
else if (switchVariable === "variable 3") {
    console.log("The value is 3");
}
else if (switchVariable === "variable 4") {
    console.log("The value is 4");
}
else if (switchVariable === "variable 5") {
    console.log("The value is 5");
}
else if (switchVariable === "variable 6") {
    console.log("The value is 6");
} else {
    console.log("The value is unknown");
}

//switch is useful when you have many conditions to check against a single variable

switch (switchVariable) {
    case "value 1":
        console.log("Yay we found our value");
        console.log("The value is 1");
        break; //we need this break in order to tell it if this case was true then we need to stop and not execute the rest of the switch statement
    case "value 2":
        console.log("Yay we found our value");
        console.log("The value is 2");
        break;
    case "value 3":
        console.log("The value is 3");
        break;
    case "value 4":
        console.log("The value is 4");
        break;
    case "value 5":
        console.log("The value is 5");
        break;
    case "value 6":
        console.log("The value is 6");
        break;
    default:
        //code to be executed if none of the cases match
        console.log("The value is unknown");
    //break - we can, but we don't have to use break in the default because this is the last line of the switch block anyway
}

//Example - program to get the day of the week

let inputDay = prompt("Enter a day of the week (1-7):"); //this will be of type string
let parsedInputDay = parseInt(inputDay); //here we parse the string to a number

if (isNaN(parsedInputDay)) {
    console.log("Invalid input! Please enter a valid number betweeen 1 and 7");
} else {
    switch (parsedInputDay) {
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        case 3:
            console.log("Wednesday");
            break;
        case 4:
            console.log("Thursday");
            break;
        case 5:
            console.log("Friday");
            break;
        case 6:
            console.log("Saturday");
            break;
        case 7:
            console.log("Sunday");
            break;
        default:
            console.log("Invalid input! Please enter a number from 1 to 7");
    }
}

//another way, without parse

switch (inputDay) {
    case "1":
        console.log("Monday");
        break;
    case "2":
        console.log("Tuesday");
        break;
    case "3":
        console.log("Wednesday");
        break;
    case "4":
        console.log("Thursday");
        break;
    case "5":
        console.log("Friday");
        break;
    case "6":
        console.log("Saturday");
        break;
    case "7":
        console.log("Sunday");
        break;
    default:
        console.log("Invalid input! Please enter a number from 1 to 7");
}

//fall through
switch (parsedInputDay) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        console.log("It's a working day");
        break;
    case 6:
    case 7:
        console.log("It's the weekend!")
        break;
    default:
        console.log("Invalid input! Please enter a number from 1 to 7");
}