let collision = {
    "planes": [
        {"x": 250, "y": 0, "width": 1518, "lock": [true, true], "z": 0, "land": true},//Main Bridge
        {"x": 1592, "y": -88, "width": 1146, "lock": [true, true], "z": 20, "land": false},//Sea Level Bridge
        {"x": 274, "y": -90, "width": 40, "lock": [true, true], "z": 30, "land": false},// Boat
        {"x": 1226, "y": 60, "width": 300, "lock": [true, true], "z": -30, "land": true},// Shop Roof
        {"x": 1248, "y": 64, "width": 0, "lock": [true, true], "z": -150, "land": false},// Sofa
        {"x": 0, "y": 64, "width": 1248, "lock": [true, false], "z": -150, "land": false},// OOBMANSECRET 1
        {"x": -1248, "y": 0, "width": 1496, "lock": [true, false], "z": -1, "land": false},// OOBMANSECRET 2
    ],
    "ladders": [
        {"x": 277, "y": 0, "depth": -90, "z": 30},//To Boat
        {"x": 1644, "y": 0, "depth": -88, "z": 30},// To Sea level bridge
        {"x": 1310, "y": 60, "depth": -60, "z": 0},//Shop Roof
        {"x": 1248, "y": 64, "depth": -4, "z": -30},// Sofa
        {"x": 0, "y": 64, "depth": -64, "z": -1},// OOBMANSECRET 1
    ],
    "interaction": [
        { // Rod Interaction
            "x": 250, "y": 0, "range": 4, "activation": "start", "condition": ()=>{return true},
            "line": ()=>{
                if (player.heldFish != undefined && fishTiers[0].includes(player.heldFish.img)){
                    return [`You attach the ${player.heldFish.name} to your rod and send it out`]
                } else if (player.heldFish != undefined && player.heldFish.img == "egg"){
                    return [`The egg shatters upon being placed on the hook`, `What a waste`]
                } else if (player.heldFish != undefined){
                    return ["This fish can't be used as bait"]
                } else if (player.line.target == 0){
                    return ["You send out your rod"]
                } else if (player.line.bait != undefined){
                    return ["You reel in your rod, your bait was used up"]
                } else {
                    return ["You reel in your rod"]
                }
            },
            "code": ()=>{
                player.dialogue.rodCheck = true

                if (player.heldFish != undefined && player.heldFish.img == "egg"){
                    unlockMedal(91606)
                    discardFish()
                    return
                }

                if (player.heldFish != undefined && fishTiers[0].includes(player.heldFish.img)){
                    discardFish()
                    player.line.bait = 1
                }

                document.querySelector(".catchInfo").innerHTML = ""
                clearInterval(catchInfoTimeout)

                if (player.line.target == 102 && player.heldFish == undefined){
                    player.line.target = 0

                    if (player.line.height == 102 && player.line.bite){// Put catch condition in place of true
                        player.heldFish = getFish()

                        playSound(`music/jingle2.mp3`, 100)

                        unlockMedal(91514, player.heldFish.name == "Biggest One")

                        splash([214, 38, 1], 100, player.heldFish.weight)

                        document.querySelector(".catchInfo").innerHTML = renderStrings(["Tier " + player.heldFish.tier, ""], "small", "centre")
                        document.querySelector(".catchInfo").innerHTML += renderStrings(textWrap(player.heldFish.name, 12), "default", "centre")
                        document.querySelector(".catchInfo").innerHTML += renderStrings([""].concat(textWrap(player.heldFish.desc, 24)), "small", "centre")
                        document.querySelector(".catchInfo").innerHTML += renderStrings(["",`£${formatDecimal(player.heldFish.value/100, 2)}`], "default", "centre")

                        catchInfoTimeout = setTimeout(()=>{
                            document.querySelector(".catchInfo").innerHTML = ""
                        }, 10000)

                        animatePlayer("Carry", 0)
                        player.line.bite = false
                    }
                    
                    player.line.bait = undefined
                } else if (player.heldFish == undefined){
                    player.line.target = 102

                    if (player.upgrades.biodiversity >= 1){
                        fishTeirChance()
                    }
                }
            }
        },
        { // Radio Interaction
            "x": 262, "y": 0, "range": 5, "activation": 0, "condition": ()=>{return true},
            "line": ()=>{
                if (player.radio.enabled){
                    return ["You switched the radio off"]
                } else {
                    return ["You switched the radio on"]
                }
            },
            "code": ()=>{
                player.radio.enabled = !player.radio.enabled

                if (mobile && player.radio.enabled){
                    activeMusic.play()
                } else {
                    activeMusic.pause()
                }
            }
        },
        { // Impassable Blockade Interaction
            "x": 1706, "y": 0, "range": 6, "activation": 0, "condition": ()=>{return true},
            "line": ()=>{
                if (player.dialogue.blockade){
                    return ["It's still the impassable blockade", "It still doesn't block your path"]
                } else {
                    return ["The impassable blockade", "It doesn't block your path"]
                }
            },
            "code": ()=>{player.dialogue.blockade = true}
        },
        { // Shop Door Activate Interaction
            "x": 1378, "y": 0, "range": 6, "activation": "end", "condition": ()=>{return !player.dialogue.shopAwake || player.heldFish != undefined},
            "line": ()=>{
                if (!player.dialogue.shopAwake){
                    return ["It's a heavy iron cell door", "You couldn't dream of opening it", "You hear loud snoring on the other side", "You knock as hard as you can"]
                }

                return []
            },
            "code": ()=>{
                if (!player.dialogue.shopAwake){
                    document.querySelector(".shopShutter").style.height = "3px"
                    player.dialogue.shopAwake = true
                    shopkeep.lastblink = Date.now()
                    shopkeep.mood = "surprise"
                    shopkeepDialogueDisplay()
                    animateShopEyes()
                } else if (player.heldFish != undefined){
                    shopkeep.lastblink = Date.now()
                    shopkeep.mood = "fedup"

                    let fish = discardFish()
                    unlockMedal(91513, fish.name == "Egg")
                    player.money += fish.value
                    shopkeepDialogueDisplay()
                    animateShopEyes()

                    player.dialogue.sellTut = true
                    document.querySelector(".sellTut").style.display = "none"
                }
            }
        },
        { // Your Boat Interaction
            "x": 274, "y": -90, "range": 50, "activation": "end", "condition": ()=>{return true},
            "line": ()=>{
                if (player.upgrades.oars == 1){
                    return ["Will you set sail?", "Climb back up to keep fishing", ["Press Z to leave"]]
                } else if (player.dialogue.boatCheck){
                    return ["Your useless boat", "It's going nowhere fast"]
                } else {
                    return ["Your boat", "The waters are still", "Your oars are missing", "You are unsure how you got here"]
                }
            },
            "code": ()=>{
                player.dialogue.boatCheck = true

                if (player.upgrades.oars == 1){
                    player.locked = true
                    player.ending.enabled = true
                    player.ending.boatVel = 20

                    activeMusic.src = `music/plainsSongA.mp3`
                    activeMusic.currentTime = 0
                    
                    activeMusic.play()

                    unlockMedal(91541)

                    document.querySelector(".victim").style.display = "none"
                    document.querySelector(".money").style.display = "none"

                    document.querySelector(".shopShutter").style.height = "32px"

                    document.querySelector(".player").style.zIndex = "1999"
                    document.querySelector(".endingBoat").style.left = document.querySelector(".prop3").style.left
                    document.querySelector(".endingBoat").style.display = "block"
                    document.querySelector(".prop3").style.display = "none"
                    document.querySelector(".textBubble").style.display = "none"
                }
            }
        },
        { // Victim Sofa Monologue
            "x": 1256, "y": 60, "range": 16, "activation": 0, "condition": ()=>{return true},
            "line": ()=>{
                return [
                    [
                        "The view is beautiful",
                        "I wish they would join me",
                        "Too busy running the shop",
                        "...",
                        "Can't force 'em",
                        "..."
                    ],
                    [
                        "You could enjoy this view forever",
                        "But eventually...",
                        "Eventually you have to move on to something new",
                        "You'll always have the memory of before",
                        "...",
                        "Unless you get amnesia or dimentia or something",
                        "I'm not a philosopher",
                        "And I'm not your mum",
                        "Make your own choices",
                        "..."
                    ],
                    [
                        "Let them know I'm waiting",
                        "..."
                    ],
                    [
                        "You can sit with me if you want",
                        "Just climb over the sofa",
                        "..."
                    ],
                    [
                        "..."
                    ]
                ][player.dialogue.victimSpeak]
            },
            "code": ()=>{
                if (player.dialogue.victimSpeak < 4){
                    player.dialogue.victimSpeak++
                }
            }
        },
        { // Victim Sofa Interaction
            "x": 1248, "y": 64, "range": 2, "activation": 0, "condition": ()=>{return true},
            "line": ()=>{
                if (player.dialogue.victimSit){
                    return ["..."]
                } else {
                    return ["...", "Thank you for sitting with me", "...", "Go left", "...", "Who said that?", "..."]
                }
            },
            "code": ()=>{
                player.dialogue.victimSit = true
                collision.planes[4].lock[0] = false
            }
        },
        { // Bin Interaction
            "x": 310, "y": 0, "range": 6, "activation": "start", "condition": ()=>{return true},
            "line": ()=>{
                if (player.heldFish != undefined){
                    return [`You threw the ${player.heldFish.name} in the bin`]
                } else {
                    return ["It's a fish bin", "You can only put fish in it", "Somehow, it never fills up"]
                }
            },
            "code": ()=>{
                unlockMedal(91512, discardFish().name == "Egg")
                player.dialogue.binTut = true
                document.querySelector(".binTut").style.display = "none"
            }
        },
        { // Fish-o-pedia Interaction
            "x": 350, "y": 0, "range": 6, "activation": "start", "condition": ()=>{return player.upgrades.biodiversity >= 2},
            "line": ()=>{return fishChance()},
            "code": ()=>{}
        },
        { // OOBMANSECRET Interaction
            "x": -1248, "y": 0, "range": 6, "activation": "end", "condition": ()=>{return true},
            "line": ()=>{
                if (player.dialogue.man){
                    return ["Well, there is not a man here", "Was there ever?", "You can't quite remember"]
                } else {
                    return ["Well, there is a man here", "He smiled and nodded his head", "You place your hand in his palm", "He smiled", "You feel your next catch will be interesting"]
                }
                
            },
            "code": ()=>{
                player.dialogue.man = true
                unlockMedal(91515)
            }
        },
        { // Shop Item Clover Interaction
            "x": 1424, "y": 0, "range": 6, "activation": 3, "condition": ()=>{return player.dialogue.shopAwake && player.heldFish == undefined && player.upgrades[upgrades.clover.id] < upgrades.clover.cap},
            "line": ()=>{
                return [upgrades.clover.name + (player.upgrades[upgrades.clover.id]!=0?` (Lv.${player.upgrades[upgrades.clover.id]})`:""), upgrades.clover.desc, [`Buy it? (£${formatDecimal(upgrades.clover.price()/100, 2)})`], ""]
            },
            "code": ()=>{
                let message = ""
                if (buyUpgrade("clover")){
                    message = "You bought the "+upgrades.clover.name
                } else if (player.upgrades[upgrades.clover.id] < upgrades.clover.cap){
                    message = "You can't afford it"
                } else {
                    message = "But it couldn't be improved"
                }

                let length = textWrap(message, 24).length
                document.querySelector(".dialogueWindow").innerHTML = renderStrings(renderDots(3-Math.floor(length/2), " ").split("").concat(textWrap(message, 24)), "default2x")
            }
        },
        { // Shop Item Hook Interaction
            "x": 1438, "y": 0, "range": 4, "activation": 3, "condition": ()=>{return player.dialogue.shopAwake && player.heldFish == undefined && player.upgrades[upgrades.hook.id] < upgrades.hook.cap},
            "line": ()=>{
                return [upgrades.hook.name + (player.upgrades[upgrades.hook.id]!=0?` (Lv.${player.upgrades[upgrades.hook.id]})`:""), upgrades.hook.desc, [`Buy it? (£${formatDecimal(upgrades.hook.price()/100, 2)})`], ""]
            },
            "code": ()=>{
                let message = ""
                if (buyUpgrade("hook")){
                    message = "You bought the "+upgrades.hook.name
                } else {
                    message = "You can't afford it"
                }

                let length = textWrap(message, 24).length
                document.querySelector(".dialogueWindow").innerHTML = renderStrings(renderDots(3-Math.floor(length/2), " ").split("").concat(textWrap(message, 24)), "default2x")
            }
        },
        { // Shop Energy Drink Interaction
            "x": 1450, "y": 0, "range": 4, "activation": 3, "condition": ()=>{return player.dialogue.shopAwake && player.heldFish == undefined && player.upgrades[upgrades.sprint.id] < upgrades.sprint.cap},
            "line": ()=>{
                return [upgrades.sprint.name + (player.upgrades[upgrades.sprint.id]!=0?` (Lv.${player.upgrades[upgrades.sprint.id]})`:""), upgrades.sprint.desc, [`Buy it? (£${formatDecimal(upgrades.sprint.price()/100, 2)})`], ""]
            },
            "code": ()=>{
                let message = ""
                if (buyUpgrade("sprint")){
                    message = "You bought the "+upgrades.sprint.name
                } else {
                    message = "You can't afford it"
                }

                let length = textWrap(message, 24).length
                document.querySelector(".dialogueWindow").innerHTML = renderStrings(renderDots(3-Math.floor(length/2), " ").split("").concat(textWrap(message, 24)), "default2x")
            }
        },
        { // Shop Biodiversity Book Interaction
            "x": 1462, "y": 0, "range": 4, "activation": 3, "condition": ()=>{return player.dialogue.shopAwake && player.heldFish == undefined && player.upgrades[upgrades.chance.id] < upgrades.chance.cap},
            "line": ()=>{
                return [upgrades.chance.name + (player.upgrades[upgrades.chance.id]!=0?` (Lv.${player.upgrades[upgrades.chance.id]})`:""), upgrades.chance.desc, [`Buy it? (£${formatDecimal(upgrades.chance.price()/100, 2)})`], ""]
            },
            "code": ()=>{
                message = ""
                if (buyUpgrade("chance")){
                    message = "You bought the "+upgrades.chance.name
                } else {
                    message = "You can't afford it"
                }

                let length = textWrap(message, 24).length
                document.querySelector(".dialogueWindow").innerHTML = renderStrings(renderDots(3-Math.floor(length/2), " ").split("").concat(textWrap(message, 24)), "default2x")
            }
        },
        { // Shop Oars Interaction
            "x": 1495, "y": 0, "range": 13, "activation": 3, "condition": ()=>{return player.dialogue.shopAwake && player.heldFish == undefined && player.upgrades[upgrades.oars.id] == 0},
            "line": ()=>{
                return [upgrades.oars.name + (player.upgrades[upgrades.oars.id]!=0?` (Owned)`:""), upgrades.oars.desc, [`Buy it? (£${formatDecimal(upgrades.oars.price()/100, 2)})`], ""]
            },
            "code": ()=>{
                message = ""
                if (buyUpgrade("oars")){
                    message = "You bought the "+upgrades.oars.name
                } else {
                    message = "You can't afford it"
                }

                let length = textWrap(message, 24).length
                document.querySelector(".dialogueWindow").innerHTML = renderStrings(renderDots(3-Math.floor(length/2), " ").split("").concat(textWrap(message, 24)), "default2x")
            }
        }
    ]
}

function plane(posX, posY, width, lock, z){
    if (player.y > posY-2 && player.y < posY+2 && player.x < posX+width+2 && player.x > posX-2 && !player.locked){
        localStorage.setItem("MASTERBAITERSAVE", JSON.stringify(player))

        if (key.ArrowRight && player.x < posX+width){
            player.x += 40*d

            if (key.x || key.Shift){
                player.x += 20*d
                player.lastFrame += d*250
                player.runningTime += d*1000

                for (let x = 0; x < player.upgrades.sprint; x++){
                    if (player.runningTime > 250*x && player.upgrades.sprint > x){
                        player.x += (20+(x*5))*d
                        player.lastFrame += d*(250+(x*50))
                    } else {
                        break
                    }
                }
            }

            document.querySelector(".player").style.transform = "scaleX(1)"
            document.querySelector(".heldFish").style.transform = "scaleX(1)"
        } else if (key.ArrowLeft && player.x > posX){
            player.x -= 40*d

            if (key.x || key.Shift){
                player.x -= 20*d
                player.lastFrame += d*250
                player.runningTime += d*1000

                for (let x = 0; x < player.upgrades.sprint; x++){
                    if (player.runningTime > 250*x && player.upgrades.sprint > x){
                        player.x -= (20+(x*5))*d
                        player.lastFrame += d*(250+(x*50))
                    } else {
                        break
                    }
                }
            }

            document.querySelector(".player").style.transform = "scaleX(-1)"
            document.querySelector(".heldFish").style.transform = "scaleX(-1)"
        } else {
            player.lastFrame = 100
            player.frame = 0
            player.runningTime = 0
        }

        if (player.x > posX+width && lock[1]){
            player.x = posX+width
        } else if (player.x < posX && lock[0]){
            player.x = posX
        }

        if (player.x > posX-1 && player.x < posX+width+1){
            if (player.heldFish != undefined){
                animatePlayer("Carry", z)
            } else {
                animatePlayer("", z)
            }

            if (!key.ArrowDown && !key.ArrowUp){
                player.y = posY
            }
        }

        return true
    } else {
        return false
    }
}

function ladder(posX, posY, depth, z){
    if (player.x > posX-2 && player.x < posX+2 && player.y > posY+depth-2 && player.y < posY+2 && !player.locked && player.heldFish == undefined){
        if (key.ArrowDown && player.y > posY+depth){
            player.y -= 15*d

            if (key.x || key.Shift){
                player.y -= 45*d
                player.lastFrame = 100
                player.frame = 0

                player.runningTime += d*1000

                for (let x = 0; x < player.upgrades.sprint; x++){
                    if (player.runningTime > 250*x && player.upgrades.sprint > x){
                        player.y -= 25*d
                        player.lastFrame += d*(250+(x*50))
                    } else {
                        break
                    }
                }
            }
        } else if (key.ArrowUp && player.y < posY){
            player.y += 15*d

            if (key.x || key.Shift){
                player.y += 10*d
                player.lastFrame += d*250
                player.runningTime += d*1000

                for (let x = 0; x < player.upgrades.sprint; x++){
                    if (player.runningTime > 250*x && player.upgrades.sprint > x){
                        player.y += 20*d
                        player.lastFrame += d*(250+(x*50))
                    } else {
                        break
                    }
                }
            }
        } else {
            player.lastFrame = 100
            player.frame = 0
        }

        if (player.y < posY+depth){
            player.y = posY+depth
        } else if (player.y > posY){
            player.y = posY
        }

        if (player.y < posY && player.y > posY+depth){
            animatePlayer("Ladder", z)

            player.x = posX
        }
        return true
    } else {
        return false
    }
}

async function interaction(posX, posY, range, dialogue, code=()=>{}, activate = 0){
    if (inRangeOf(player.x, posX, range) && player.y == posY){
        document.querySelector(".textBubble").style.display = "block"
        document.querySelector(".textBubbleText").innerHTML = renderString("z", "small")

        if (((key.z && !held.z) || (key[" "] && !held[" "])) && !player.locked && document.querySelector(".dialogueWindow").style.top != "0px"){
            playSound(`sfx/confirm.mp3`, 100)
            if (key.z){
                held.z = true
            } else if (key[" "]){
                held[" "] = true
            }

            player.locked = true
            document.querySelector(".textBubble").style.display = "none"

            document.querySelector(".dialogueWindow").style.top = "0px"

            if (activate == "start"){
                code()
            }

            for (let x = 0; x < dialogue.length; x++){
                player.dialogue.confirm = false

                if (typeof dialogue[x] == "object"){
                    player.locked = false
                    let length = textWrap(dialogue[x][0], 24).length
                    document.querySelector(".dialogueWindow").innerHTML = renderStrings(renderDots(3-Math.floor(length/2), " ").split("").concat(textWrap(dialogue[x][0], 24)), "default2x")
                } else {
                    let length = textWrap(dialogue[x], 24).length
                    document.querySelector(".dialogueWindow").innerHTML = renderStrings(renderDots(3-Math.floor(length/2), " ").split("").concat(textWrap(dialogue[x], 24)), "default2x")
                }

                if (activate == x){
                    code()
                }

                async function awaitInteract(){
                    return new Promise((resolve) => {
                        const wait = setInterval(function() {
                            if ((key.z && !held.z) || (key[" "] && !held[" "])) {
                                playSound(`sfx/confirm.mp3`, 100)
                                
                                if (key.z){
                                    held.z = true
                                } else if (key[" "]){
                                    held[" "] = true
                                }

                                clearInterval(wait)
                                resolve(true)
                            }
                            if (!inRangeOf(player.x, posX, range) || player.y != posY){
                                clearInterval(wait)
                                resolve(false)
                            }
                        }, 20)
                    })
                }

                if (!await awaitInteract()){
                    document.querySelector(".dialogueWindow").style.top = "-256px"
                    player.locked = false
                    return
                }
            }

            player.locked = false

            document.querySelector(".dialogueWindow").style.top = "-256px"

            if (activate == "end"){
                code()
            }
        }
    }
}

function runCollisionLogic(){
    if (player.locked){return}

    // plane movement logic
    for (let x = 0; x < collision.planes.length; x++){
        plane(
            collision.planes[x].x,
            collision.planes[x].y,
            collision.planes[x].width,
            collision.planes[x].lock,
            collision.planes[x].z
        )
    }

    // ladder movement logic
    for (let x = 0; x < collision.ladders.length; x++){
        ladder(
            collision.ladders[x].x,
            collision.ladders[x].y,
            collision.ladders[x].depth,
            collision.ladders[x].z
        )
    }

    // interaction logic
    document.querySelector(".textBubble").style.display = "none"
    for (let x = 0; x < collision.interaction.length; x++){
        if (collision.interaction[x].condition()){
            interaction(
                collision.interaction[x].x,
                collision.interaction[x].y,
                collision.interaction[x].range,
                collision.interaction[x].line(),
                collision.interaction[x].code,
                collision.interaction[x].activation
            )
        }
    }
}