console.log(document);

//accessing elements by ID
//returns one element - the one with the id that we provided
let firstParagraph = document.getElementById("first-paragraph");
console.log(firstParagraph);

//accessing elements by class name
//it always returns an array of elements
let domExplanationDivs = document.getElementsByClassName("dom-explanation");
console.log(domExplanationDivs);

//if we want to access a specific element from the return array we need to use the index
console.log(domExplanationDivs[0]);
console.log(domExplanationDivs[1]);

//accessing elements by tag name
//it always returns an array of elements
let allParagraphs = document.getElementsByTagName("p");
console.log(allParagraphs);
console.log(allParagraphs[3]); //the fourth paragraph

//accessing elements by class name by using query selector
//querySelector returns the first element that matches the given selector (it does not return all elements)
let domExplanationDivByQuerySelector = document.querySelector(".dom-explanation");
console.log(domExplanationDivByQuerySelector); //it returns the first div

//we use querySelectorAll if we want to access multiple elements that match the given selector
let domExplanationDivsByQuerySelectorAll = document.querySelectorAll(".dom-explanation");
console.log(domExplanationDivsByQuerySelectorAll);

//we can use the same combination of selectors that we had in css
let listItems = document.querySelectorAll("#node-types li"); //all li that are in the ul with id node-types
console.log(listItems);
console.log(listItems[0]);

//Travesing the DOM tree

//Accessing the parent element
let secondParagraph = document.getElementById("second-paragraph");
let parentDiv = secondParagraph.parentElement;
console.log(parentDiv);

//Accessing the sibling elements
//next/previousSibling returns the whole node
//next/previousElement sibling returns the element
let nextElementSibling = secondParagraph.nextElementSibling;
console.log(nextElementSibling);

let previousElementSibling = secondParagraph.previousElementSibling;
console.log(previousElementSibling);

let nextSibling = secondParagraph.nextSibling;
console.log(nextSibling);

let previousSibling = secondParagraph.previousSibling;
console.log(previousSibling);

//Accessing children of an element
let listTypes = document.getElementById("node-types");
console.log(listTypes);

let childrenOfList = listTypes.children;
console.log(childrenOfList);

//specific element - we access it by index
console.log(childrenOfList[0]);

let lastChild = listTypes.lastElementChild;
console.log(lastChild);