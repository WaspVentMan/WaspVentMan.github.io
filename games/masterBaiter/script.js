let player = {
    "x": 310,
    "y": -90,
    "lastFrame": 0,
    "frame": 0,
    "runningTime": 0,
    "dialogue": {
        "blockade": false,
        "shopAwake": false,
        "shopAwakeReact": false,
        "boatCheck": false,
        "rodCheck": false,
        "victimSpeak": 0,
        "victimSit": false,
        "man": false,
        "manegg": false
    },
    "weather": {
        "rain": 0,
        "lastDrop": Date.now(),
        "windspeed": 0
    },
    "radio": {
        "enabled": false
    },
    "line": {
        "height": 0,
        "target": 0,
        "lastBite": 0,
        "bite": false,
        "bait": undefined
    },
    "upgrades": {
        "catchLuck": 0,
        "catchSpeed": 0,
        "sprint": 0,
        "oars": 0,
        "biodiversity": 0
    },
    "locked": false,
    "heldFish": undefined,
    "money": 0,
    "ending": {
        "enabled": false,
        "lastRow": Date.now(),
        "boatVel": 0
    },
    "discovered": []
}

let catchInfoTimeout = false

try {
    let save = JSON.parse(localStorage.getItem("MASTERBAITERSAVE"))
    if (save != null && save.length == undefined){
        player = save
    }

    player.weather.lastDrop = Date.now()
} catch {}

loadProps()

for (x in Object.keys(upgrades)){
    buyUpgrade(Object.keys(upgrades)[x], false)
}

if (player.dialogue.shopAwake){
    document.querySelector(".shopShutter").style.height = "3px"
}

if (player.heldFish != undefined){
    document.querySelector(".heldFish").style.left = 512-(player.heldFish.width/2) + "px"

    document.querySelector(".heldFish").style.width = player.heldFish.width + "px"
    document.querySelector(".heldFish").style.height = player.heldFish.height + "px"

    document.querySelector(".heldFish").style.backgroundImage = `url(img/fish/${player.heldFish.img}.png)`
}

if (player.dialogue.victimSit){
    collision.planes[4].lock[0] = false
}

if (player.dialogue.binTut){
    document.querySelector(".binTut").style.display = "none"
}

if (player.dialogue.sellTut){
    document.querySelector(".sellTut").style.display = "none"
}

for (upgrade in upgrades){
    console.log(upgrade)
    if (player.upgrades[upgrades[upgrade].id] == undefined){
        player.upgrades[upgrades[upgrade].id] = 0
    }
}

if (player.discovered == undefined){
    player.discovered = []
}

if (player.upgrades.biodiversity < 2){
    document.querySelector(".fishopedia").style.display = "none"
}

document.querySelector(".credits").innerHTML = renderStrings(credits, "default2x")

function animatePlayer(mode, z = undefined){
    document.querySelector(".debugInfo").innerHTML += renderString(`Player:`, "default", "left")
    document.querySelector(".debugInfo").innerHTML += renderString(`Pos: ${Math.round(player.x)}, ${Math.round(player.y)}`, "default", "left")
    document.querySelector(".debugInfo").innerHTML += renderString(`Frame: ${(player.frame%2==0?"idle":("walk"+(Math.ceil(player.frame/2))))+mode}`, "default", "left")
    
    player.lastFrame += d*1000

    while (player.lastFrame > 150){
        player.frame++
        player.lastFrame -= 150

        if (player.frame % 2 == 0){
            playSound(`sfx/footstep${Math.floor(Math.random()*6)}.mp3`, key.x==true?100:50)
        }

        if (player.frame >= 4){player.frame = 0}
    }

    if (player.frame % 2 == 0){
        document.querySelector(".heldFish").style.bottom = "138px"
    } else {
        document.querySelector(".heldFish").style.bottom = "139px"
    }

    if (z != undefined){
        document.querySelector(".player").style.zIndex = String(1000+z)
    }

    document.querySelector(".player").style.top = Math.round(372-player.y) + "px"
    document.querySelector(".textBubble").style.top = Math.round(352-player.y) + "px"
    document.querySelector(".player").style.backgroundImage = `url(img/player/${(player.frame%2==0?"idle":("walk"+(Math.ceil(player.frame/2))))+mode}.png)`
}

function animateDoor(){
    let dist = 1378 - player.x

    document.querySelector(".shopDoorContainer").style.left = (384+(dist*10))+"px"

    document.querySelector(".money").innerHTML = renderString(`£${formatDecimal(player.money/100, 2)}`, "default2x")

    if (player.dialogue.shopAwake && player.y == 0){
        document.querySelector(".shopDoorContainer").style.top = "0px"
        if (dist > -20 && dist < 20){
            animateShopEyes(dist)
            document.querySelector(".shopTextBubble").style.opacity = "100%"
            document.querySelector(".shopDoor").style.display = "none"
        } else {
            document.querySelector(".shopTextBubble").style.opacity = "0%"
            document.querySelector(".shopDoor").style.display = "block"
        }

        if (dist > -8 && dist < 8){
            document.querySelector(".door").style.backgroundImage = "url(img/doorC.png)"
        } else if (dist > -20 && dist < 0){
            document.querySelector(".door").style.backgroundImage = "url(img/doorR.png)"
        } else if (dist > 0 && dist < 20){
            document.querySelector(".door").style.backgroundImage = "url(img/doorL.png)"
        } else {
            document.querySelector(".door").style.backgroundImage = "url(img/door.png)"
        }
    } else {
        document.querySelector(".shopDoorContainer").style.top = "-1024px"
    }
}

function renderLine(){
    try {
        if (player.line.target < player.line.height){
            player.line.height -= 98*d
        } else if (player.line.target > player.line.height){
            player.line.height += 98*d
        } else {
            player.line.height = player.line.target
        }

        if (player.line.height < 0){
            player.line.height = 0
        }

        if (player.line.height >= 102){
            player.line.height = 102

            if (!player.line.bite && Math.random()*10>(9.99-(player.upgrades.catchSpeed/100))){
                player.line.bite = true
                player.line.lastBite = Date.now()
            }

            if (Date.now()-player.line.lastBite > 10000){
                player.line.bite = false
            }
        }

        if (player.line.bite){
            let lineanim = Math.sin((Date.now()-player.line.lastBite)/50)
            if (lineanim > 0.5 || lineanim < -0.5){
                document.querySelector(".line").style.backgroundImage = `url(img/line${Math.ceil(lineanim)}.png)`
                document.querySelector(".hook").style.backgroundImage = `url(img/hook${Math.ceil(lineanim)}.png)`
            } else {
                document.querySelector(".line").style.backgroundImage = `url(img/line.png)`
                document.querySelector(".hook").style.backgroundImage = `url(img/hook.png)`
            }
        } else {
            document.querySelector(".line").style.backgroundImage = `url(img/line.png)`
            document.querySelector(".hook").style.backgroundImage = `url(img/hook.png)`
        }

        document.querySelector(".line").style.height = player.line.height + "px"
        document.querySelector(".hook").style.top = 370+player.line.height + "px"
    } catch {}
}

let fishTiers = [
    [ // Tier 0
        "worm",
        "smallFry",
        "clam",
        "shrimp"
    ],
    [ // Tier 1
        "bigger",
        "fish",
        "snail",
        "swordFish"
    ],
    [ // Tier 2
        "puffer",
        "jellyfish",
        "crab",
        "dolphin"
    ],
    [ // Tier 3
        "bigone",
        "clone",
        "orca"
    ],
    [ // Tier 4
        "biggerone"
    ],
    // [ // Tier 5
    //     "biggerone"
    // ],
    // [ // Tier 6
    //     "biggerone"
    // ],
    // [ // Tier 7
    //     "biggerone"
    // ],
    // [ // Tier 8
    //     "biggerone"
    // ],
    // [ // Tier 9
    //     "biggerone"
    // ]
]

let fish = {
    "egg": {
        "name": "Egg",
        "desc": "A gift",
        "weight": [1, 0],
        "value": [577, 0],
        "width": 10,
        "height": 11,
        "img": "egg"
    },
    "smallFry": {
        "name": "Small Fry",
        "desc": "It's Small",
        "weight": [0.1, 0],
        "value": [10, 20],
        "width": 4,
        "height": 3,
        "img": "smallFry"
    },
    "clam": {
        "name": "Clam",
        "desc": "It has no pearls for you",
        "weight": [0.1, 0],
        "value": [25, 50],
        "width": 10,
        "height": 10,
        "img": "clam"
    },
    "shrimp": {
        "name": "Shrimp",
        "desc": "It shrimple, really",
        "weight": [0.1, 0],
        "value": [25, 20],
        "width": 4,
        "height": 6,
        "img": "shrimp"
    },
    "worm": {
        "name": "Worm",
        "desc": "Free bait",
        "weight": [0.1, 0],
        "value": [1, 1],
        "width": 10,
        "height": 10,
        "img": "worm"
    },
    "bigger": {
        "name": "Bigger Fish",
        "desc": "It's not as small",
        "weight": [0.35, 0.1],
        "value": [100, 75],
        "width": 12,
        "height": 6,
        "img": "bigger"
    },
    "puffer": {
        "name": "Pufferfish",
        "desc": "Round bouncy boy",
        "weight": [0.1, 0.1],
        "value": [500, 250],
        "width": 12,
        "height": 12,
        "img": "puffer"
    },
    "crab": {
        "name": "Crab",
        "desc": "Pinch pinch",
        "weight": [0.25, 0.1],
        "value": [550, 100],
        "width": 18,
        "height": 9,
        "img": "crab"
    },
    "jellyfish": {
        "name": "Jellyfish",
        "desc": "I hope you're wearing gloves",
        "weight": [0.05, 0.05],
        "value": [600, 250],
        "width": 14,
        "height": 15,
        "img": "jellyfish"
    },
    "fish": {
        "name": "Fish",
        "desc": "The Fishest Fish",
        "weight": [0.25, 0.1],
        "value": [50, 50],
        "width": 12,
        "height": 6,
        "img": "testHeld"
    },
    "snail": {
        "name": "Snail",
        "desc": "Slimy",
        "weight": [0.25, 0.1],
        "value": [75, 50],
        "width": 10,
        "height": 10,
        "img": "snail"
    },
    "swordFish": {
        "name": "Swordfish",
        "desc": "Unusable in a swordfight",
        "weight": [0.5, 0.25],
        "value": [100, 200],
        "width": 24,
        "height": 8,
        "img": "swordfish"
    },
    "dolphin": {
        "name": "Dolphin",
        "desc": "Funny jumpy guys",
        "weight": [1, 0.25],
        "value": [500, 500],
        "width": 30,
        "height": 12,
        "img": "dolphin"
    },
    "bigone": {
        "name": "Big One",
        "desc": "It's Big",
        "weight": [5, 5],
        "value": [10000, 10000],
        "width": 120,
        "height": 40,
        "img": "thebigone"
    },
    "clone": {
        "name": "Clone",
        "desc": "It's You",
        "weight": [1, 0],
        "value": [10000, 25000],
        "width": 8,
        "height": 12,
        "img": "clone"
    },
    "orca": {
        "name": "Orca",
        "desc": "It destroyed a jetty",
        "weight": [2, 1],
        "value": [15000, 20000],
        "width": 108,
        "height": 43,
        "img": "orca"
    },
    "biggerone": {
        "name": "Biggest One",
        "desc": "The Biggest",
        "weight": [10, 5],
        "value": [100000, 100000],
        "width": 1024,
        "height": 246,
        "img": "biggestOne"
    }
}

function discardFish(){
    let newFish = Object.assign({}, player.heldFish)

    player.heldFish = undefined

    animatePlayer("")

    document.querySelector(".heldFish").style.backgroundImage = ``

    return newFish
}

function getFish(){
    let tier = 0

    if (player.line.bait != undefined){
        tier = player.line.bait
    }

    while (Math.random() > 0.75-(player.upgrades.catchLuck/100) && tier < fishTiers.length-2){
        tier++
    }

    if (Math.random() > 0.95-(player.upgrades.catchLuck/100) && tier == fishTiers.length-2){
        tier++
    }

    let newFish = Object.assign({}, fish[randomListItem(fishTiers[tier])])

    if (player.dialogue.man && !player.dialogue.manegg){
        newFish = Object.assign({}, fish.egg)
        player.dialogue.manegg = true
        tier = "man"
    }

    newFish.tier = tier

    let seed = Math.random()

    document.querySelector(".heldFish").style.left = 512-(newFish.width/2) + "px"

    document.querySelector(".heldFish").style.width = newFish.width + "px"
    document.querySelector(".heldFish").style.height = newFish.height + "px"

    document.querySelector(".heldFish").style.backgroundImage = `url(img/fish/${newFish.img}.png)`

    newFish.weight = newFish.weight[0]+(newFish.weight[1]*seed)
    newFish.value = Math.round(newFish.value[0]+(newFish.value[1]*seed))

    if (!player.discovered.includes(newFish.name)){
        player.discovered.push(newFish.name)
    }

    return newFish
}

function fishTeirChance(){
    document.querySelector(".catchInfo").innerHTML = ""

    let tierChance = 1
    for (let x = 0; x < fishTiers.length; x++){
        if (x == 0 && player.line.bait != undefined){
            x = player.line.bait
        }

        if (x == fishTiers.length-1){
            document.querySelector(".catchInfo").innerHTML += renderString(`Teir ${x} - ${formatDecimal(tierChance*100, 2).length == 4?" ":""}${formatDecimal(tierChance*100, 2)}%`, "small")
        } else {
            document.querySelector(".catchInfo").innerHTML += renderString(`Teir ${x} - ${formatDecimal(((tierChance-(tierChance*(1-(0.75-(player.upgrades.catchLuck/100))))))*100, 2).length == 4?" ":""}${formatDecimal(((tierChance-(tierChance*(1-(0.75-(player.upgrades.catchLuck/100))))))*100, 2)}%`, "small")
            
        }
        
        if (x == fishTiers.length-2){
            tierChance *= 1-(0.95-(player.upgrades.catchLuck/100))
        } else {
            tierChance *= 1-(0.75-(player.upgrades.catchLuck/100))
        }
        
    }
}

function fishChance(){
    let fishIndex = []
    let tierChance = 1
    for (let x = 0; x < fishTiers.length; x++){
        let fishPage = "Teir " + x
        if (x == fishTiers.length-1){
            for (y in fishTiers[x]){
                if (player.discovered.includes(fish[fishTiers[x][y]].name)){
                    fishPage += (" \n " + fish[fishTiers[x][y]].name + ": " + formatDecimal((tierChance/fishTiers[x].length)*100, 5)+"%")
                } else {
                    fishPage += (" \n Unknown: " + formatDecimal((tierChance/fishTiers[x].length)*100, 5)+"%")
                }
                
            }
        } else {
            for (y in fishTiers[x]){
                if (player.discovered.includes(fish[fishTiers[x][y]].name)){
                    fishPage += (" \n " + fish[fishTiers[x][y]].name + ": " + formatDecimal(((tierChance-(tierChance*(1-(0.75-(player.upgrades.catchLuck/100)))))/fishTiers[x].length)*100, 2)+"%")
                } else {
                    fishPage += (" \n Unknown: " + formatDecimal(((tierChance-(tierChance*(1-(0.75-(player.upgrades.catchLuck/100)))))/fishTiers[x].length)*100, 2)+"%")
                }
            }
            
        }

        fishIndex.push([fishPage])
        
        if (x == fishTiers.length-2){
            tierChance *= 1-(0.95-(player.upgrades.catchLuck/100))
        } else {
            tierChance *= 1-(0.75-(player.upgrades.catchLuck/100))
        }
        
    }

    unlockMedal(91608, fishTiers.join().split(",").length == player.discovered.length)

    return fishIndex
}

function doWeather(){
    player.weather.windspeed = Math.sin(Date.now()/100000)*100

    if (Math.sin(Date.now()/174050) > 0){
        while (Date.now()-player.weather.lastDrop > 7.5){
            player.weather.lastDrop += 7.5
            spawnParticle([(player.x-768)+(Math.random()*1536), 256, 0.75+(Math.random()*0.5)], [player.weather.windspeed, -(208), 0], 400+(Math.random()*100), `raindrop${(player.weather.windspeed<0)+0}`, [4, 6], "line")
        }
    } else {
        player.weather.lastDrop = Date.now()
    }
}

spawnBirds(20)
createBirds()

let tick = Date.now()
let d = 0
setInterval(()=>{
    d = (Date.now()-tick)/1000
    tick = Date.now()

    document.querySelector(".debugInfo").innerHTML = ""
    
    doWeather()

    runCollisionLogic()

    scrollProps()
    scrollParticles()

    renderBirds()
    renderLine()

    animateDoor()

    doMusicShit()

    if (player.ending.enabled){
        doCredits()
    }
}, 16)