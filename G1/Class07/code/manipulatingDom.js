let mainTitle = document.getElementById("main-title");
let descriptionElements = document.getElementsByClassName("description");

console.log(mainTitle.textContent);

//Text content changes only the text content
//we can change the text content completely or add a new value or addition text to it
mainTitle.textContent = "New text content for main title";
console.log(mainTitle.textContent);
mainTitle.textContent += " - updated dynimacally in our js file";
console.log(mainTitle.textContent);

descriptionElements[0].innerText = ""; //change the text to nothing
descriptionElements[0].innerText = "Updated description"; //add a value for the first element that has a class description

//Inner html - we can add html elements in js
let footer = document.getElementsByTagName("footer")[0];
console.log(footer);

footer.innerHTML = `<p> G1 Javascript 2026 </p> 
<p>We are learning about DOM</p>`;
console.log(footer);

//if we use textcontent or innerText and write html - the html will not be processed and it will be shown as plain text
//we need to use innerHtml if we want it to be processed
//footer.innerText += "<p>Hello</p>"
footer.innerHTML += "<p>Hello</p>";

let movies = ["Harry Potter", "Lord of the rings", "James Bond"];

let moviesContainer = document.getElementById("movies-container");

//<ul>
//<li>Harry Potter</li>
//<li>Lord of the rings</li>
//<li>James Bond </li>
//</ul>

function renderMovies(movies){
    let html="<ul>"; //we need to first open the ul element
    for(let movie of movies){
        html+=`<li>${movie}</li>`; //it will iterate the array and create a li for each movie
    }
    html+="</ul>"; //we need to close the ul
    console.log(html);
    moviesContainer.innerHTML = html;
}

renderMovies(movies);

//Working with attributes
let footerText = footer.querySelector("p"); //this way we are selecting the first p of the footer
footerText.setAttribute("class", "added-paragraph"); //we add it a class 
console.log(footer);
console.log(footerText.getAttribute("class"));

//changing style of an element
let styleText = document.getElementById("style-text");
styleText.style.color = "blue";