"use strict"

const me = {
    name: 'udhay',
    getname() {
        console.log(this.name, this)
    }
}

const clickMeBtn = document.querySelector('#clickMe')
clickMeBtn.addEventListener('click',
    // cannont use apply or call because 
    // they won't return a funtion 
    // they call the function on the way
    // it won't give the cb to 'click' event listner
    // during mount it will call the function
    // me.getname.call(me)
    // me.getname() // also called after mount not wait for click
    me.getname.bind(me) // udhay {name: 'udhay', getname: ƒ}
)

class Counter {
    constructor(start = 0, increment = 1) {
        this.count = start
        this.increment = increment
    }

    start() {
        setInterval(this.incrementAndPrint.bind(this), 1000)
        // here have to bind
        // unless this will be window in incrementAndPrint because of setInterval
        // bind provides the function that wrapped by the this of class instance
    }

    startArrow() {
        // arrow functions don't have their own this
        // it will take the class this from here
        setInterval(() => {
            this.incrementAndPrint()
        }, 1000)
    }


    incrementAndPrint() {
        console.log(this.count)
        this.count += this.increment
    }
}

//----------------------------------------------------------------------------//
// ***** arrow functions and this
// arrow functions don't have their own this
