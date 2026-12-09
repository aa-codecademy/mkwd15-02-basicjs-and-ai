           //0         1            2            3         4          5           6
let days = ["Monday", "Tuesday", "Wednesday", "Thirsday", "Friday", "Saturday", "Sunday"];
let day = "Monday";

console.log(days[2]); //Wednesday - the third element
console.log(days);

let emptyArray = [];
console.log(emptyArray);

//our array in js can contain different types of data
let mixedArray = ["G1", 42, "hello", false, null, [1,2]];
console.log(mixedArray); //we can even have an array as an item in another array

console.log("Before the change: " + mixedArray[1]); //42
mixedArray[1] = 100;
console.log("After the change: " + mixedArray[1]);


//We can access the length of the array using the length 
console.log(`There are ${days.length} days in a week`);

//the last element of an array is always length-1 (because our indexes start from 0)
console.log(days[days.length-1]);
days[days.length-1]="Funday";
console.log(days[days.length-1]);
days[5-2]; //days[3]

//days[days.length]; //does not exist

//one way of adding new items to an array
let studentsG1 = ["Bojan", "Filip", "Armin", "Angel"];
console.log("Before adding new students");
console.log(studentsG1);
studentsG1[studentsG1.length] = "Kiril"; //Adding Kiril to the end of the array
console.log("After adding a new student");
console.log(studentsG1);

//Some methods we can use to manipulate arrays

//push() - adds one or more elements to the END of the array
studentsG1.push("Natalija");
console.log(studentsG1);

//unshift() - adds one or more elements to the BEGINNING of the array
studentsG1.unshift("Marko");
console.log(studentsG1);

//pop() - removes one item from the END of the array and RETURNS the item
let removedStudent = studentsG1.pop();
console.log(removedStudent);
console.log(studentsG1);

//shift() - removes one item from the BEGINNING of the array and RETURNS the item
let firstStudent = studentsG1.shift();
console.log(firstStudent);
console.log(studentsG1);

