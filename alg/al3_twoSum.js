// You get an array of numbers and one target number. Find two numbers in the array that add up to the target, and return their positions (indexes), not the numbers themselves.

// Rules
// There is always exactly one correct pair.
// You can't use the same element twice. In [3, 2, 4] with target 6, 3 + 3 isn't allowed, because there's only one 3.
// If no pair exists (we discussed this last time), return [] after your loops.

function twoSum(arrOfNum, target) {
    let idxToRtrn = []
    const map = new Map()
    for(let i = 0; i < arrOfNum.length; i++) {
        const firstNum = arrOfNum[i]
        const need = target - firstNum
        const secondNum = map.get(firstNum)
        map.set(need, {
            need,
            i,
            firstNum
        })
        if(secondNum) {
            idxToRtrn = [secondNum.i, i]
            break
        } 
    }
    return idxToRtrn
}

console.log(twoSum([2, 7, 11, 15], 9))  // [0, 1]
console.log(twoSum([3, 2, 4], 6))       // [1, 2]
console.log(twoSum([3, 3], 6)) // [0, 1]

// solution
// loop an array find need by minus the num from target
// use need as a key and put needed things in obj of map
// check of the key using the firstNum
// if exists is the pair to add with the map's first entry
// return the indices