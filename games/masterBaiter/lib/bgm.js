let songs = [
    "badTripA.mp3",
    "badTripB.mp3",
    "mountain.mp3",
    "plainsSongA.mp3",
    "plainsSongB.mp3",
    "forest.mp3",
    "hilltopA.mp3",
    "hilltopB.mp3",
    "detune.mp3",
    "flats.mp3",
]

let newsong = randomListItem(songs)

let activeMusic = new Audio(`music/${newsong}`)
let manMusic = new Audio(`music/man.mp3`)
let oceanNoise = new Audio(`music/ocean.mp3`)
let rainNoise = new Audio(`music/rain.mp3`)
oceanNoise.loop = true
rainNoise.loop = true
manMusic.loop = true

function startTheMusic(){
    activeMusic.play()
    oceanNoise.play()
    rainNoise.play()
    manMusic.play()
}

function doMusicShit(){
    1-(rangeOf(player.x, 262)/256)
    
    rainNoise.volume = (Math.sin(Date.now()/174050) > 0?0.1:0)

    manMusic.volume = clamp(0, 0.25, 0.25-(rangeOf(player.x, -1248)/2048))
    activeMusic.volume = clamp(0, 0.25, player.radio.enabled?((1-(rangeOf(player.x, 262)/256))*0.25):0)

    if (player.ending.enabled){
        activeMusic.volume = 1
    }

    if (activeMusic.currentTime >= activeMusic.duration){
        if (player.ending.enabled){
            localStorage.removeItem("MASTERBAITERSAVE")
            location.reload()
        }

        let newsong = randomListItem(songs)
        if (Math.random() > 0.999){newsong = "fumble.mp3"}
        activeMusic.src = `music/${newsong}`

        activeMusic.currentTime = 0
        activeMusic.play()
    }
}