let credits = [
    "MASTER BAITER",
    "",
    "Created by",
    "Jacob Taylor",
    "",
    "Music by",
    "Dexter Taylor",
    "",
    "Jellyfish Design",
    "Maxine Coppard",
    "",
    "Playtesters:",
    "Paul Taylor",
    "Tracy Hustwith",
    "Leroy D'eath",
    "Beabeabeabeabeabeabeabeabeabea",
    "",
    "Thank You For Playing"
]

function doCredits(){
    if (Date.now()-player.ending.lastRow > 2000){
        player.ending.boatVel += 20
        player.ending.lastRow = Date.now()
    }
    player.x += player.ending.boatVel*d

    player.ending.boatVel -= (player.ending.boatVel/2)*d
    if (player.ending.boatVel < 0){
        player.ending.boatVel = 0
    }

    document.querySelector(".credits").style.top = ((512) - ((256+document.querySelector(".credits").getBoundingClientRect().height) * (activeMusic.currentTime / activeMusic.duration))) + "px"
}