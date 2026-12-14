let hotel = {
    //key-value pairs of properties and methods and their values

    //key : value //we put comma if we want to add more key-value pairs
    name: "Aleksandar Palace",
    numberOfRooms: 100,
    hasGym: true,
    roomTypes: ['single', 'double', 'suite'],
    printRoomTypes: function (){
        for(let roomType in this.roomTypes){ //with this we access the property roomTypes of this concrete object
            console.log(roomType);
        }
    }
}


//dot notation
//we use the name of the object . the name of the property/method that we want to call
hotel.printRoomTypes();
console.log(hotel.name);