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
    constructor(side) {
        this.side = side
        this.area = this.side ** 2
    }

    areaByMethod() {
        return this.side ** 2
    }

    get areaAsGetter() { // it is a function but get use as a property
        return this.side ** 2
    }
}

const square = new Square(5)
console.log(square.side) // 5
square.side = 10
console.log(square.side) // 10
console.log(square.area) // 25 instead of 100
console.log(square.areaByMethod()) // 100 as expected, but here it looks like method calling
console.log(square.areaAsGetter) // 100 by prefix the function with get that function can be used as a property on the instance created by class
