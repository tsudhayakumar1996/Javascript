var name = "udahy" // lifted to window object function scope
// window.name = "udahy"
function printName () {
    let age = 30,
        color = 'dusky'
}

// console.log(age, color) // let const block scope outside that scrope always undefined

if(name === 'udahy') {
    var interest = "shuttle"
}

console.log(interest) // shuttle var can be accessed outside the block (function scroped)

for(var i = 0; i <= 5; i++) {
    console.log(i)
}

console.log(i) // i declared as var so can be accessed outside the block

//----------------------------------------------------------------------------//
// *****scope chain how the js look for a variable
// 1. In the local scope
// 2. In the outer function scope
// 3. Global scope

let age = 10

function outer() {
    let age = 'agelesss'
    console.log(age) // agelesss
    function inner() {
        let age = 'Eternal'
        console.log(age) // Eternal
        function superInner() {
            let age = "Thanos"
            console.log(age) // thanos
            // what about update
            age = 'Knull'
            console.log(age) // knull
            // during reassign js checks the same order only update that scope's variable
        }
        superInner()
        console.log(age) // Eternal
    }
    inner()
    console.log(age) // agelesss
}

outer()

console.log(age) // 10