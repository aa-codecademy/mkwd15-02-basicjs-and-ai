function findNumber(number, array) {
    let occurenceCounter = 0;

    //we iterate through all items in our array
    for (let item of array) {
        if (item === number) { //if the item of the array equals the number we are searching for - increase the counter 
            occurenceCounter++;
        }
    }
    return occurenceCounter;
}

let numbers = [3, 45, 5, 32, 5, 67, 5];
let result = findNumber(5, numbers);
console.log(result);
let findThree = findNumber(3, numbers);
console.log(findThree);