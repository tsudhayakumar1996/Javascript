// find the first unique charecter in the given word

// 1. loop over the given word
// 2. create the single letter as a key of map with the object {count and i}
// 3. take map.values and check the count === 1 and take the i

// map.values() only gives the MapIterator where object.values() gives an array
// here needed to [...MapIterator]
// can say hasmap count

function firstUniqChar(word) {
    let map = new Map()
    for(let i = 0; i < word.length; i++) {
        const letter = word[i]
        const prev = map.get(letter)
        map.set(letter, {
            count: (prev?.count ?? 0) + 1,
            i: prev?.i ?? i
        })
    }
    const idx = [...map.values()].find(obj => obj.count === 1)?.i ?? -1
    return idx
}

firstUniqChar("leetcode")     // → 0
firstUniqChar("loveleetcode")  // → 2
firstUniqChar("aabb")       // → -1
firstUniqChar("aabc") // 2