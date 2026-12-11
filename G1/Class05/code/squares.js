//we are making a function so that we can reuse the logic
//and so that we can decide what will be the start and what will be the end
function sumOfSquares(start, end){

    let sum = 0; //we need a variable outside of the loop that we will add to inside the loop

    //we want to go from for ex. 101, 102, 103, 104..... 150
    while(start <= end){
        //sum = sum + Math.pow(start, 2); //start* start
        //because sum is on both sides of the assignement (=) we can use a shortcut
        sum += Math.pow(start, 2);  // +=, -=, *= ...
        start++;
    }
    return sum; //the return must be after the loop ends
}

let result = sumOfSquares(101, 150);
console.log(result);
let result2 = sumOfSquares(1, 30);
console.log(result2);