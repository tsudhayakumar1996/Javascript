class Triangle {
    constructor(base = 0, height = 0) {
        this.base = base
        this.height = height
    }

    // methods
    getArea() {
        console.log((this.base * this.height) / 2 )
    }

    getHypotenous() {
        console.log(Math.sqrt(this.base ** 2 + this.height ** 2))
    }

    describe() {
        console.log("I am triangle with base " + this.base + " and height " + this.height)
    }
}

class ColorTriangle extends Triangle {
    constructor(base, height, color) {
        super(base, height) // calls parent constructor fn
        this.color = color
    }

    // methods
    describe() {
        super.describe() // calls parent describe()
        console.log("I am " + this.color +  " triangle and " + this.super.describe())
    }
}

//----------------------------------------------------------------------------//

// static properties
class Circle {
    constructor(dia) {
        this.dia = dia
    }

    static pie = 3.142857 // it can live in the constructor (this.constructor.pie) and in class (Circle.pie) not in object instance 
    

    // methods
    getArea() {
        console.log(this.constructor.pie * (this.dia / 2) ** 2 )
    }

    getPerimeter() {
        console.log(Circle.pie * this.dia)
    }
}

//----------------------------------------------------------------------------//

// static methods
/**
 * usecases:-
 * 1) used for group static methods inside the class
 * 2) used to create the new instance of the class
 */

// 1
class MathOprtn {
    static addNums(a, b) {
        return a + b
    }
    static mulNums(a, b) {
        return a * b
    }
}

// 2
class ChildName {

    constructor(name) {
        this.name = name
    }

    static getChildName() {
        const name = ['aaby', 'baby', 'caby', 'daby']
        return new ChildName(ChildName.choice(name))
    }

    static choice(arr) {
        const randIdx = Math.floor(Math.random() * arr.length)
        return arr[randIdx]
    }
}

//----------------------------------------------------------------------------//

// practice 1
class Validator {
    
    static requiredCheck(gnVal) {
        if(!gnVal) throw new Error("Please check all the params")
    }
    
    static stringCheck(gnVal) {
        Validator.requiredCheck(gnVal)
        if(typeof gnVal !== "string") throw new Error("Please provide the value as string")
    }
    
    static numCheck(gnVal) {
        Validator.requiredCheck(gnVal)
        if(typeof gnVal !== "number") throw new Error("Please provide the value as number")
    }
}

class Book {
    constructor(title, author, year) {
        Validator.stringCheck(title)
        Validator.stringCheck(author)
        Validator.numCheck(year)
        this.title = title
        this.author = author    
        this.year = year
    }
}

class Ebook extends Book {
    constructor(title, author, year, fileSize) {
        super(title, author, year)
        Validator.numCheck(fileSize)
        this.fileSize = fileSize
    }
    
    download() {
        console.log(this.title + this.fileSize)
    }
}

// practice 2
class ArrayUtils {
    constructor() {
        throw new Error("ArrayUtils cannot be instantiated.")
    }

    // methods
    static checkEmtArr(arr) {
        if(Array.isArray(arr) && arr.length === 0) throw new Error("Array should be valid")
    }

    static average(arr) {
        ArrayUtils.checkEmtArr(arr)
        return (arr.reduce((total, num) => total + num, 0)) / arr.length
    }

    static max(arr) {
        return Math.max(...arr)
    }
}

/**
 * lets say 2 classes A & B and A extends B
 * if A don't have constructor JS calls B's constructor automatically 
 * if A does have a constructor then should call super() in A's constuctor, this calls the B's constructor
 */

//----------------------------------------------------------------------------//
// getters
class Square {

    static allowedColors = new Set(["red", "green", "blue"])

    constructor(side, color) {
        this.setSide(side)
        this.setColor(color)
    }

    setSide(side) {
        if(side < 0) throw new Error("Side cannot be negative value")
        else this._side = side
    }

    setColor(color) {
        if(Square.allowedColors.has(color)) this._color = color
        else throw new Error("Provided color is not allowed")
    }

    areaByMethod() {
        return this.side ** 2
    }

    // getters
    get color() {
        return this._color
    }

    get side() {
        return this._side
    }

    // setters
    set color(color) {
        this.setColor(color)
    }

    set side(side) {
        this.setSide(side)
    }
}

const square = new Square(5, "red")
console.log(square.side) // 5
console.log(square._side) // 5
square.side = 10 // calls side(10)
console.log(square.side) // 10
console.log(square._side) // 10
square.color = "red" // Uncaught Error: Provided color is not allowed

// practice
class User {
    constructor(fName, lName) {
        this._fName = fName
        this._lName = lName
    }

    set name(fullName) {
        const [fName, lName] = fullName.split(" ")
        this._fName = fName
        this._lName = lName
    }

    get name() {
        return this._fName + this._lName
    }
}

const user = new User("udhay", "kumar")
console.log(user.name) // udhay kumar
user.name = "Raju T" 
console.log(user.name) // Raju T

//----------------------------------------------------------------------------//
// private and public fields

class Cat {
    static numOfCats = 0
    // public
    name
    breed
    numLegs = 4
    hasTail = true
    // private
    #callCat
    constructor(name, breed) {
        this.name = name
        this.breed = breed
    }

    set callCat(callingWord) {
        this.#callCat = callingWord
    }

    get callCat() {
        return this.#callCat
    }
}

const cat = new Cat('tom', 'cartoon')
cat.callCat = 'meaw'
console.log(cat.callCat)