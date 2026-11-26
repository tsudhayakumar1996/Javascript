// anagram

// 1. sort the word and use it as a unique key
// 2. check the value of the key in the object if exist just push new word 
// 3. using Object.values select only the values of anagrams

// can say hasmap group

function groupAnagrams(words) {
    let grpd = {}
    for(const word of words) {
        const srtd = word.split("").sort().join("");
        (grpd[srtd] ??= []).push(word)
    }
    return Object.values(grpd)
}

console.log(groupAnagrams(['abc', 'bac', 'dke', 'kdkdk', 'udhay', 'dhauy']))