let days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

//initial value   condition    //increment(change value of i)
for (let i = 0; i < days.length; i++) {
    console.log(`i ${i}`);
    console.log(`${days[i]}`);  //days[0], days[1], days[2] ..... days[6]
}

//console.log(i); //error

let numbers = [1, 23, 54, 324, 54543];

for (let i = 0; i <= numbers.length - 1; i++) {
    console.log(`i ${i}`);
    console.log(`${numbers[i]}`); //numbers[0], numbers[1], numbers[2]..
}

for (let i = numbers.length - 1; i >= 0; i--){
     console.log(`i ${i}`);
    console.log(`${numbers[i]}`); //numbres[4], numbers[3], numbers[2], numbers[1], numbers[0]
}

//for-of

console.log("=====For-of======");

//for each number in numbers
for(let num of numbers){
  console.log("Num: " + num);
}

let sum = 0; //we need to declare it outside of the loop, so that we don't restart it in each iteration
for(let num of numbers){
    sum += num;
}

console.log("Sum: " + sum);
