// to avoid callback hell
// promise chain can be used
// all promise will run sequentially
// only one .catch enough at the end of promise chain

const uri = 'https://pokeapi.co/api/v2/pokemon'

fetch(uri + '/1')
    .then(r => {
        console.log(r + 'response 1')
        return fetch(uri + '/2')
    })
    .then(r => {
        console.log(r + 'response 2')
        return fetch(uri + '/3')
    })
    .then(r => {
        console.log(r + 'response 3')
        return fetch(uri + '/4')
    })
    .then(r => {
        console.log(r + 'response 4')
    })
    .catch(e => console.log("Single catch block enough to get an error from promise chain"))

// run via node then only *node async.js
    const fs = require('fs')

const readFileAsync = (fileName) => new Promise((resolve, reject) => {
    fs.readFile(fileName, 'utf-8', (err, data) => {
        if(err) reject(err)
            else resolve(data)
    })
})

const bulkRead = async() => {
    try {
        const files = Promise.allSettled([readFileAsync('./read1.txt'), readFileAsync('./read.txt')])
        console.log(await files, 'file one and file 2')
    } catch (error) {
        console.log(error, 'error')
    }   
}

bulkRead()