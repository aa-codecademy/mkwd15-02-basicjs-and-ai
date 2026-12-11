let days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

//each day of the array days
for (let day of days) {
    //print until Wednesday, when it reaches Wednesday (when the condition is true) - break and end the loop
    if (day == "Wednesday") {
        break;
    }
    console.log(day);
}

for (let day of days) {
    //print all days except Wednesday - skip that iteration
    if (day == "Wednesday") {
        continue;
    }
    console.log(day);
}


//BONUS Example
//this is an infinite loop that we will end according to the users choice
//we use this when we don't know from the start how many times we will have to iterate - the user is the one deciding
while(true){
    let input = prompt("Please enter an input or enter X if you want to exit");

    if(input === "x" || input === "X"){
        break; //we exit the infinite loop if the user enters x
    }

    console.log(input);
}