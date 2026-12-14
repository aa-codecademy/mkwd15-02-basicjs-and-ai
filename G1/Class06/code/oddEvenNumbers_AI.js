//Write a JS function that takes an array and a string (odd or even) and returns  a new array containing only the odd or even numbers from the original array based on the string provided.
//dont use the filter method - find it out manually 
function filterOddEvenNumbers(arr, type) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        //when we divide by 2 if the number is odd it will give us a remainder of 1 and if it is even it will give us a remainder of 0
        if (type === 'odd' && arr[i] % 2 !== 0) {
            result.push(arr[i]);
            //when we divide by 2 if the number is even it will give us a remainder of 0 and if it is odd it will give us a remainder of 1
        } else if (type === 'even' && arr[i] % 2 === 0) {
            result.push(arr[i]);
        }
    }
    return result;
}

console.log(filterOddEvenNumbers([1, 2, 3, 4, 5, 6], 'odd')); // [1, 3, 5]
console.log(filterOddEvenNumbers([1, 2, 3, 4, 5, 6], 'even')); // [2, 4, 6]