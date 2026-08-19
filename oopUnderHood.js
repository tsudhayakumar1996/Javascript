//----------------------------------------------------------------------------//
// new under the hood
// it does 4 things
// 1) Creates an empty object
// 2) sets the keyword this to be that object
// 3) returns the object - return this
// 4) creates a link to the object's prototype
function Dog(name, breed) {
    this.name = name
    this.breed = breed
    // the below way of function is copied over every new object create
    // these functions are not attached to the object's prototype
    // this.bark = function () {
    //     console.log(this.name + ' can bark')
    // }
    // this.sleep = function () {
    //     console.log(this.name + ' is sleeping')
    // }
}

new Dog("Jacky", "German Shepperd") // with new it will become constructor function
// without new inside the Dog function this will be window
// new creates an object 
// attached this to be that object

// this will create the prototype
// attaches this prototype to every object the Dog object
// advantage is no duplicate functions 
// shared via the prototype object
// *** 4th point of new under the hood 4) creates a link to the object's prototype
Dog.prototype.bark = function () {
    console.log(this.name + ' can bark')
}

Dog.prototype.sleep = function () {
    console.log(this.name + ' is sleeping')
}

// prototype chain
const grandParent = {
    greet() {
        return "Hi there"
    }
}

const parent = {
    color: 'purple',
    sing() {
        return "La La La"
    },
    __proto__: grandParent
}

const child = {
    num: 2,
    __proto__: parent
}

// if I call child.greet() 
// checks child no greet fun
// checks it's __proto__ *parent there also no greet fun
// check parent's __proto__ where greet fun live
// note grandParent has the Object proto where all the child and parent has its chained __proto__

// class example
class DogClass {
    constructor(name, breed) {
        this.name = name
        this.breed = breed
    }
    bark() {
        return this.name + ' says woof!'
    }
    sleep() {
        return this.name + ' is sleeping ozzz!'
    }
}

// here
// properties will live in class
// but the methods automatically lifted to __proto__ 
// in constructor function need to manually assign methods in proto for efficient