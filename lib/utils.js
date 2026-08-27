function randomListItem(list){
    return list[Math.floor(Math.random()*list.length)]
}

function clamp(min, max, value){
    return Math.min(max, Math.max(min, value))
}

async function gimmie(url) {
    let response = await fetch(url)
    return await response.json()
}

async function wait(ms){
    return new Promise((resolve) => {
        setTimeout(function() {
            resolve()
        }, ms)
    })
}

function inRangeOf(x, y, z){
    return x > y-z && x < y+z
}

function rangeOf(x, y){
    return Math.abs(x-y)
}

function calcHypotenuse(a, b) {return Math.sqrt((a * a) + (b * b))}