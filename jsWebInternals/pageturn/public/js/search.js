import { debounce } from "./util.js"

const input = document.getElementById('search')

input.addEventListener('input', (e) => search(e))

const search = debounce((e) => {
    devlog(`search request -> ${e.target.value}`)
}, 500)