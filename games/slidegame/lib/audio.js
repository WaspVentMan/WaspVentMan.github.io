let sounds = [[], []]
function playSound(sound, vol = 100, bank = 0){
    if (player.effects.tinnitus != 0){
        vol /= player.effects.tinnitus
    }

    if (vol <= 0){return}

    let a = new Audio(sound)
    a.play()
    a.volume = Math.max(0, Math.min((vol/100), 100))

    sounds[bank].push(a)

    if (sounds[bank].length > 24){
        sounds[bank][0].pause()
        sounds[bank].splice(0, 1)
    }
}

let music = []
function playMusic(sound, vol = 100){
    if (vol <= 0){return}

    let a = new Audio(sound)
    a.play()
    a.volume = Math.max(0, Math.min((vol/100), 100))
    
    music.push(a)

    if (music.length > 16){
        music[0].pause()
        music.splice(0, 1)
    }
}

function clearSound(){
    for (let x = 0; x < sounds[0].length; x++){
        sounds[0][x].pause()
    }
    for (let x = 0; x < sounds[1].length; x++){
        sounds[1][x].pause()
    }
    sounds = [[], []]
}

function clearMusic(){
    for (let x = 0; x < music.length; x++){
        music[x].pause()
    }
    music = []
}