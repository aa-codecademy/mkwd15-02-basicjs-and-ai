let counter = 0;

while(counter <= 5){
    console.log("Counter value: " + counter);
    //don't forget to change the value of the counter so that eventually the condidtion becomes false
    counter++; //counter = counter +  1;
}

//while with arrays

let days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

let index = 0; //we want to start from the firt item of the array and that one has the index 0
// while(index <= days.length - 1){}
while(index < days.length){
console.log("Day: " + days[index]); //in the first iteration it will be days[0], then days[1], then days[2]...
index++; //don't forget to change the value of index
}