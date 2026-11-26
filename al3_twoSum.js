// You get an array of numbers and one target number. Find two numbers in the array that add up to the target, and return their positions (indexes), not the numbers themselves.

// Rules
// There is always exactly one correct pair.
// You can't use the same element twice. In [3, 2, 4] with target 6, 3 + 3 isn't allowed, because there's only one 3.
// If no pair exists (we discussed this last time), return [] after your loops.

function twoSum(arrOfNum, target) {
    for(let i = 0; i < arrOfNum.length; i++) {
        console.log(arrOfNum[i])
    }
}

twoSum([3, 2, 4], 6)   // → [1, 2]   2 + 4 = 6
twoSum([3, 3], 6)      // → [0, 1]   3 + 3 = 6 (two different elements, same value)