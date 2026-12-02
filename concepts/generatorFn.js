// in generator function the yield value will be there upon calling next()
function* fibonacci() {
    let a = 0,
    b = 1;
    while(true) {
        yield a;
        [a,b] = [b, a+b]
    }
}

const fibGen = fibonacci()

// get 20 fibnacci nums
for(let i = 1; i <= 20; i++) {
    console.log(fibGen.next().value)
}

// exercise
// 1 parseAndCheck Exercise
// Create a function parseAndCheck that takes an array of values.
// The function should return a new array with all values parsed to a number using parseFloat .
// If the parsing results in a NaN, throw an error with the message "Invalid Number"

function parseAndCheck(arr) {
    return arr.map(n => {
        const parsed = parseFloat(n)
        if(isNaN(parsed)) throw new Error("Invalid Number")
        return parsed
    })
}

// Prefix and Postfix Exercise
// Fix the buggy code! Right now the starter code has a small bug in it. Here is what we need to do.
// Create a function named decrementArrayElements that takes an array of integers as an argument. The function should decrement each element of the array by 1. The array should be modified in place, and the function should return the modified array.

// Each element in the array should be decremented by 1.
// The array should be modified in place. The function should not create a new array.
// If the array is empty, it should remain unchanged.

function decrementArrayElements(arr) {
    return arr.map(a => --a)
}

// rangeGenerator Exercise
// Implement a generator function rangeGenerator that takes two arguments start and end and yields numbers in the range[start, end].

// If start is greater than end, the generator should yield numbers in a reverse order.
function* rangeGenerator(start, end) {
    let num = start
    if(start <= end) {
       for(let i = start; i < end; i++) {
        yield num
        num++
       }
    } else if(start >= end) {
        for(let i = start; i > end; i--) {
            yield num
            num--
        }
    }
}

const rngGenI = rangeGenerator(1,7)
const rngGenD = rangeGenerator(6,3)
const rngGenE = rangeGenerator(0, 0)
const rngGenM = rangeGenerator(-1, 5)