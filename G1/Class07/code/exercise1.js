//Select the first div
let firstDiv = document.getElementById("first");
let anotherWayFirstDiv = document.querySelector("div");

//Select all paragraphs
let paragraphs = document.getElementsByTagName("p");

//Select the last div
//let lastDiv = document.getElementsByTagName("div")[2];
let lastDiv = document.getElementsByTagName("body")[0].getElementsByTagName("div")[2];
console.log(lastDiv);

//Select the header 3 in the last div
let h3InLastDiv = lastDiv.getElementsByTagName("h3")[0];

//Select the header 1 in the last div
let h1InLastDiv = lastDiv.getElementsByTagName("h1")[0];
let anotherWayH1 = h3InLastDiv.previousElementSibling;

//Get the text from the first paragraph in the second div
let paragraphSecondDivText = document.getElementsByClassName("anotherDiv")[0].firstElementChild.textContent;

//Add the word "text" to the text element in the second div
document.querySelector("text").textContent +="text";

//Change the text of the header 1 in the last div
h1InLastDiv.textContent = "New text content for H1";

//Change the text of the header 3 in the last div
h3InLastDiv.textContent = "New text content for H3";