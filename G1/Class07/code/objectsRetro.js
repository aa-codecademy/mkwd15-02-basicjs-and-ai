//objects literal

let personBob = {
    firstname: "Bob",
    lastname: "Bobsky",
    age: 40,
    city: "Skopje",
    printInfo: function(){
        console.log(`Person: ${this.firstname} ${this.lastname} has ${this.age}`);
    }
}

console.log(personBob.firstname);
personBob.printInfo();

window.console.log();

//this is a classic variable
let firstname = "Trajko";
console.log(firstname);

let object = {
    firstname: "Trajko"
}

console.log(object.firstname);

//it is not recommended to use var - it is an old way to declare variables and should not be used anymore
var lastname = "Trpkovski";
console.log(lastname);
console.log(window.lastname);


//Object
let personPetko = new Object();
personPetko.firstname = "Petko";
personPetko.lastname = "Petkovski";
personPetko.email = "petko@gmail.com";

//Constructor function
function Person(firstname, lastname, age, city){
    this.firstname = firstname;
    this.lastname = "Lastname";
    this.age = age;
    this.city = city;
    this.printInfo = function(){
      console.log(`Person: ${this.firstname} ${this.lastname} has ${this.age}`);
    }
}

let bob = new Person("Bob", "Bobsky", 40, "Skopje");
bob.printInfo();

let petko = new Person("Petko", "Petkovski", 25, "Ohrid");
petko.printInfo();