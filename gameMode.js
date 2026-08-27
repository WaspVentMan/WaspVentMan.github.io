let player = {
    "type": "button",
    "pos": [396, 0],
    "vel": [0, 0],
    "lastFrame": 0,
    "frame": 0
}


let tick = Date.now()
let d = 0
function gameMode(){
    d = (Date.now()-tick)/1000
    tick = Date.now()

    if (player.type == "button"){
        document.querySelector(".player").style.width = "8px"
        document.querySelector(".player").style.height = "16px"
        characterButtonLogic()
    } else if (player.type == "masterBaiter"){
        document.querySelector(".player").style.width = "10px"
        document.querySelector(".player").style.height = "12px"
        characterMasterBaiterLogic(0, 0, 790)
    } else if (player.type == "peaks87"){
        document.querySelector(".player").style.width = "48px"
        document.querySelector(".player").style.height = "32px"
        characterPeaks87Logic()
    }

    if (key.x && !held.x && player.pos[1] == 0 && Math.round(player.vel[0]) == 0){
        held.x = true
        if (player.type == "button"){
            player.type = "masterBaiter"
            player.pos[0] -= 1
        } else if (player.type == "masterBaiter"){
            player.type = "peaks87"
            player.pos[0] -= 19
        } else if (player.type == "peaks87"){
            player.type = "button"
            player.pos[0] += 20
        }
    }
}

function characterButtonLogic(){
    player.pos[1] += player.vel[1]*d*30
    
    if (player.pos[1] < 0){
        player.pos[1] = 0
        player.vel[0] = 0

        if (player.vel[1] < -1){
            //sfx("sfx/land.mp3", 25)
            player.vel[0] = 0
        }
        player.vel[1] = 0

        if (key.z){
            player.vel[1] = 8
            //sfx("sfx/jump.mp3", 10)
        }

        if (key.ArrowLeft){
            player.vel[0] = -60
        } else if (key.ArrowRight){
            player.vel[0] = 60
        }

        if (player.pos[0] + (player.vel[0]*d) < 0){
            player.vel[0] = -10
            player.pos[0] = 64 - player.vel[0]*d
        } else if (player.pos[0] + (player.vel[0]*d) > 784){
            player.vel[0] = 10
            player.pos[0] = 440 - player.vel[0]*d
        }
    } else {
        if (key.ArrowLeft){
            if (player.vel[0] > -60){
                player.vel[0] -= 300*d
            }
        } else if (key.ArrowRight){
            if (player.vel[0] < 60){
                player.vel[0] += 300*d
            }
        }
    }
    
    player.pos[0] += player.vel[0]*d
    player.pos[1] += player.vel[1]*d
    player.vel[1] -= 0.5*d*60

    // render
    document.querySelector(".player").style.left = Math.round(player.pos[0]) + "px"
    document.querySelector(".player").style.top = (document.querySelector(".posts").children[0].getBoundingClientRect().height-16)-Math.round(player.pos[1]) + "px"
    document.querySelector(".player").style.backgroundImage = `url(img/players/button/sheet1.png)`

    if (player.vel[0] < 0){
        document.querySelector(".player").style.transform = "scaleX(-1)"
    } else if (player.vel[0] > 0){
        document.querySelector(".player").style.transform = "scaleX(1)"
    }
}

function animatePlayer(mode){
    player.lastFrame += d*1000

    while (player.lastFrame > 150){
        player.frame++
        player.lastFrame -= 150

        if (player.frame % 2 == 0){
            //playSound(`sfx/footstep${Math.floor(Math.random()*6)}.mp3`, key.x==true?100:50)
        }

        if (player.frame >= 4){player.frame = 0}
    }

    document.querySelector(".player").style.top = (document.querySelector(".posts").children[0].getBoundingClientRect().height-12)-Math.round(player.pos[1]) + "px"
    document.querySelector(".player").style.left = player.pos[0] + "px"
    document.querySelector(".player").style.backgroundImage = `url(img/players/masterBaiter/${(player.frame%2==0?"idle":("walk"+(Math.ceil(player.frame/2))))+mode}.png)`
}

function characterMasterBaiterLogic(posX, posY, width){
    if (player.pos[1] > posY-2 && player.pos[1] < posY+2 && player.pos[0] < posX+width+2 && player.pos[0] > posX-2){
        if (key.ArrowRight && player.pos[0] < posX+width){
            player.pos[0] += 40*d

            if (key.z || key.Shift){
                player.pos[0] += 20*d
                player.lastFrame += d*250
            }

            document.querySelector(".player").style.transform = "scaleX(1)"
        } else if (key.ArrowLeft && player.pos[0] > posX){
            player.pos[0] -= 40*d

            if (key.z || key.Shift){
                player.pos[0] -= 20*d
                player.lastFrame += d*250
            }

            document.querySelector(".player").style.transform = "scaleX(-1)"
        } else {
            player.lastFrame = 100
            player.frame = 0
        }

        if (player.pos[0] > posX+width){
            player.pos[0] = posX+width
        } else if (player.pos[0] < posX){
            player.pos[0] = posX
        }

        if (player.pos[0] > posX-1 && player.pos[0] < posX+width+1){
            animatePlayer("")

            if (!key.ArrowDown && !key.ArrowUp){
                player.pos[1] = posY
            }
        }

        return true
    } else {
        return false
    }
}

function characterPeaks87Logic(){
    player.pos[0] += (player.vel[0]*60)*d
    player.pos[1] += (player.vel[1]*60)*d

    let forceLeft = player.pos[0] + player.vel[0] > 752
    let forceRight = player.pos[0] + player.vel[0] < 0

    if (player.pos[1] <= 0){
        //document.querySelector(".touchButtU").style.display = "block"
        player.vel[1] = 0
        player.pos[1] = 0

        if (forceLeft || key.ArrowLeft && !forceRight){
            player.vel[0] -= 30*d
        }
        
        if (forceRight || key.ArrowRight && !forceLeft){
            player.vel[0] += 30*d
        }
        
        if (key.z){
            held.z = true
            //playSound("audio/jump" + Math.ceil(Math.random()*4) + ".mp3")
            player.vel[1] = 5
        }

        player.vel[0] -= (player.vel[0]*10)*d

        if (Math.abs(player.vel[0]) < 1e-4){
            player.vel[0] = 0
        }
    } else {
        //document.querySelector(".touchButtU").style.display = "none"
        if (forceLeft || key.ArrowLeft && !forceRight){
            held.ArrowLeft = true
            player.vel[0] -= 6*d
        }
    
        if (forceRight || key.ArrowRight && !forceLeft){
            held.ArrowRight = true
            player.vel[0] += 6*d
        }
    }

    player.vel[1] -= (0.2*60)*d

    document.querySelector(".player").style.left = (Math.round(player.pos[0]) + "px")
    document.querySelector(".player").style.top = (document.querySelector(".posts").children[0].getBoundingClientRect().height-32)-Math.round(player.pos[1]) + "px"
    document.querySelector(".player").style.backgroundImage = `url(img/players/peaks87/peakMan.png)`
}



setInterval(gameMode, 1000/60)