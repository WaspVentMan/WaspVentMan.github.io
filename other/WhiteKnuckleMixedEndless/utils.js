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

function average(array){return array.reduce((a, b) => a + b) / array.length}

function listLowest(array){
    let low = array[0]
    for (let x = 0; x < array.length; x++){
        if (array[x] < low){low = array[x]}
    }
    return low
}

function listHighest(array){
    let high = array[0]
    for (let x = 0; x < array.length; x++){
        if (array[x] > high){high = array[x]}
    }
    return high
}