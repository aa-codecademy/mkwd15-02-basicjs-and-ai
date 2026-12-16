//Literal notation
//we use curly brackers {}
let hotel = {
    name: "Continental",
    rooms: 100,
    bookedRooms: 30,
    hasGym: false,
    checkAvailability: function () {
        return this.rooms - this.bookedRooms; //with the keyword this we access the properties of this concrete objects
    }
}

console.log(hotel.name);
console.log(hotel.hasGym);
console.log(hotel.checkAvailability());


//Exercise 1

let student = {
    //key : value
    firstName: "Petko",
    lastName: "Petkovski",
    id: 1234,
    age: 25,
    email: "petko@gmail.com",
    canCode: true
};

let anotherStudent = {
    firstName: "Stanko",
    lastName: "Stankovski",
    id: 4321,
    age: 32,
    email: "stanko@gmail.com",
    canCode: true,
    address: "Address1"
}

console.log(`Hello ${student.firstName} ${student.lastName}!`);
console.log(`Hello ${anotherStudent.firstName} ${anotherStudent.lastName}!`);

//Constructor notation

let newObject = new Object();
console.log(newObject);

newObject.newProperty = "new property";
console.log(newObject);

newObject.newMethod = function () {
    console.log("I am an object method");
}

//objectName.method()
newObject.newMethod();

//update an object
console.log(newObject.newProperty);
newObject.newProperty = "updated new property";
console.log(newObject.newProperty);
console.log(newObject);

//delete a propety from an object
console.log(newObject.newProperty);
delete newObject.newProperty;
console.log(newObject);

//Exercise2
student.firstName = "Trajko";
student.lastName = "Trajkovski"
student.email = "trajko@gmail";

console.log(student);

//Exercise 3
let trainer = {
    name: "Stefan",
    lastName: "Stefanovski",
    academy: "Avenga academy",
    lecture: "Objects"
}

//delete the lecture property
delete trainer.lecture;
console.log(trainer);

//Add a property age 
trainer.age = 30;
console.log(trainer);

//Add a method getFullName that returns the full name
trainer.getFullName = function () {
    return `${this.name} ${this.lastName}`; //this points to the object we are working with -> our trainer
}

console.log(trainer.getFullName());

//update the lastname property
trainer.lastName = "Petkovski";
console.log(trainer);

//Constructor function
//the name is usually with an uppercase first letter
function Hotel(hotelName, rooms, booked) {
    //this.name points to the property of the obejct that we are creating
    //hotelName is the param value that we will assign as value to the property name of the object that we are creating
    this.name = hotelName;

    //this.rooms is the property of the object we are creating -> rooms is the param that we send when we send values for our object
    this.rooms = rooms + 5;
    this.bookedRooms = booked;
    this.checkAvailability = function(){
        //debugger
        return this.rooms - this.bookedRooms;
    }
}

//when creating the object we use the new keyword and the name of the constructor function and we send the values as params
let hotelContinental = new Hotel("Continental", 100, 50);
let hotelPalace = new Hotel("Aleksandar Palace", 150, 50);
let anotherHotel = new Hotel("Another", 50, 10);

console.log(hotelContinental);
console.log(hotelPalace);
console.log(anotherHotel);

hotelContinental.checkAvailability();
hotelPalace.checkAvailability();
anotherHotel.checkAvailability();


//This keyword - this always points to the object that we are currently working with
console.log(window);

//window is the global object and we can ommit it when calling its properties and methods
alert("Hello from window");

window.alert("Hello from window");
//here we are accessing the global object - window and its properties and methods
//we are working with that object - so here this points to the window objact
this.alert("Hello from window by this");

let rectangle = {
    width: 500,
    heigth: 500,
    getArea: function(){
        return this.width * this.heigth; //here the keyword this is accessing the current obj that we are working with
    }
}

console.log(rectangle.getArea());

//this is a function in the global scope (it is not a part of some our object, it is a part of the window)
function windowSize(){
    let width = this.innerWidth;//this will point to the window object
    let height = this.innerHeight;
    return [height, width];
}

windowSize();
//window.windowSize();
