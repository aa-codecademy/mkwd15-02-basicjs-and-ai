let numbers = [35, 1, -5, 8, 12, 45, 56, 33, 99, 2];
let anotherArray = [22, 43, -6, 77, 84, 100, 123];
let negativeArray = [-3, -5, -1, -6,-87];

//we want the same logic for multiple different arrays
function findLargestValue(array){
  let index = 0;
  let maxValue = array[0]; //initial value for max - we use the first item and we will compare all the items of the array and see which one will be max

  //array is the parameter of our function and it will have the value of the array that we sent as argument when calling the function
   while(index < array.length){
    console.log("Index: " + index);
    console.log("Current item: "+ array[index]);

 
    //logic here
    if(maxValue < array[index]){ //if the value of the current max is less then the value of the current item - the current item should become the maxValue
        maxValue = array[index];
    }

    index++; //don't forget to increase the value of index
   }

   return maxValue; //we return after the loop ended
}

console.log(findLargestValue(numbers));
console.log(findLargestValue(anotherArray));
console.log(findLargestValue(negativeArray));