// JS looking for left of the dot fot find its this
//----------------------------------------------------------------------------//
// this in object

const person = {
    name: 'person raju',
    sing: function () {
        console.log(this.name + ' sings la la la')
    }
}

const singCall = person.sing // 'udhay sings la la la'
const personSing = person.sing
personSing() // ' sings la la la' no error for this.name

//----------------------------------------------------------------------------//
// this in class
class Cat {
    constructor(name, age) {
        this.name = name
        this.age = age
    }

    static getName() {
        console.log(this.name);
    }

    dance() {
        console.log(this.name + ' dancing');
    }

    speak(word) {
        console.log(this.name + ' speaking ' + word)
    }
}

const fluffy = new Cat("Fluffy");
fluffy.dance() // Fluffy dancing
const fDance = fluffy.dance
const fSpeak = fluffy.speak
// detached method
// class methods always follow strict JS
// so undefined
// fDance("Salsa") // error? error for this.firstname
// the only we can call the static method is like Class.staticmethod or statuc variable
// here this is not class instance as above this will be the class itself
Cat.getName()

//----------------------------------------------------------------------------//
// this in unattached function

// this method by default attaced in widow object on normal mode
// during strict mode this will be undefined
function getname() {
    return "I am udhay"
}

//----------------------------------------------------------------------------//
// manipulate value of this
// ***** call
// 1) call used to call the function on the particular object
// as we saw before fDance("Salsa") gives error because that method is detached so this will become undefined since JS class follows strict mode
fDance.call(fluffy) // this call function attached fulffy instance as this
fDance.call(Cat) // attaching Cat class 1) it is not practical, by default class have the name property (the class name so o/p Cat dancing)
// call have params argument
fSpeak.call(fluffy) // Fluffy speaking undefined // bcs param not passed but speak need param
fSpeak.call(fluffy, 'meow')

const udhay = {
    name: "person udhay"
}
singCall.call(udhay)
// above singCall for person obj
// here attached with udhay obj
// so this.name will be ✅ person udhay not ❌ person raju

//----------------------------------------------------------------------------//
// ***** apply
// same as call but receives the arguments in array
fSpeak.apply(fluffy, ['meow'])

//----------------------------------------------------------------------------//
// ***** bind
// bind yield new function with the provided context permanently
console.log(fSpeak.bind(fluffy, 'meow from bind method')) // returns a function
const bindFSpeak = fSpeak.bind(fluffy, 'meow from bind method')
bindFSpeak() // Fluffy speaking meow from bind method

// binding arguments
function applySalesTax(taxRate, price) {
    console.log(price + price * taxRate)
}

const applySalesTaxIndia = applySalesTax.bind(null, 0.05)
applySalesTaxIndia(100)

