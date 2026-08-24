let shopkeep = {
    "lastblink": Date.now(),
    "mood": "calm"
}

const shopkeepDialogue = {
    "surprise": [
        "Bloody hell, you scared me!"
    ],
    "angry": [
        "Don't do that again mate."
    ],
    "fedup": [
        "Take your bloody money."
    ],
    "glee": [
        "Thanks for buying mate.",
        "Enjoy it mate.",
        "Don't use it all at once.",
        "Buy some more while you're at it.",
        "I like money."
    ],
    "talkLeft": [
        "Go catch some fish.",
        "Do you have anything better to do other than just standing around?",
        "I'm not here voluntarily.",
        "Buy whatever's most expensive, it's probably the best.",
        "Lotta birds, huh?",
        "Sofa's not for sale anymore, my mate's using it.",
        "Don't steal anything.",
        "Don't buy the oars, the ending isn't satisfying."
    ],
    "shock": [
        "Please rethink your decision."
    ]
}

let upgrades = {
    "hook": {
        "name": "Enticing Hook",
        "desc": "Get bites more often (fish not included)",
        "id": "catchSpeed",
        "cap": 99,
        "price": ()=>{return 50*(1+(player.upgrades.catchSpeed**1.5))},
        "obj": "shopHook"
    },
    "clover": {
        "name": "Lucky Clover",
        "desc": "Better chance for better fish",
        "id": "catchLuck",
        "cap": 50,
        "price": ()=>{return 100*(1+(player.upgrades.catchLuck**1.6))},
        "obj": "shopClover"

    },
    "sprint": {
        "name": "Energy Drink",
        "desc": "Pep up your step with the \"drink\"",
        "id": "sprint",
        "cap": 5,
        "price": ()=>{return 500*((1+player.upgrades.sprint)**3)},
        "obj": "shopDrink"
    },
    "oars": {
        "name": "Oars",
        "desc": "Oars fors boats",
        "id": "oars",
        "cap": 1,
        "price": ()=>{return 99999},
        "obj": "shopOars"
    },
    "chance": {
        "name": "Marine Biodiversity Book",
        "desc": "The odds, the odds! It's not news to me!",
        "id": "biodiversity",
        "cap": 2,
        "price": ()=>{return 1000*(1+(player.upgrades.biodiversity*4))},
        "obj": "shopBiod"
    }
}

function buyUpgrade(id, buy = true){
    if (player.upgrades[upgrades[id].id] >= upgrades[id].cap){
        document.querySelector("."+upgrades[id].obj).style.display = "none"
        return false
    }

    if (player.money >= upgrades[id].price() && player.upgrades[upgrades[id].id] < upgrades[id].cap && buy){
        player.money -= upgrades[id].price()
        player.upgrades[upgrades[id].id]++

        shopkeep.lastblink = Date.now()
        shopkeep.mood = "glee"

        if (id == "oars"){
            shopkeep.mood = "shock"
        }

        if (id == "chance" && player.upgrades[upgrades[id].id] >= 2){
            document.querySelector(".fishopedia").style.display = "block"
        }

        shopkeepDialogueDisplay()
        animateShopEyes()

        if (player.upgrades[upgrades[id].id] >= upgrades[id].cap){
            document.querySelector("."+upgrades[id].obj).style.display = "none"
        }

        return true
    }
    return false
}

function animateShopEyes(dist){
    document.querySelector(".shopEyes").style.left = Math.round(Math.sin(Date.now()/10000))-dist + "px"
    document.querySelector(".shopEyes").style.top = Math.round(Math.sin(Date.now()/1000)-16) + "px"

    document.querySelector(".debugInfo").innerHTML += renderString(``, "default", "left")
    document.querySelector(".debugInfo").innerHTML += renderString(`Shopkeeper:`, "default", "left")
    document.querySelector(".debugInfo").innerHTML += renderString(`Mood: ${shopkeep.mood}`, "default", "left")
    document.querySelector(".debugInfo").innerHTML += renderString(`Blink Chance: ${Math.max(0, Math.round((Date.now()-(shopkeep.lastblink+5000))/320))}%`, "default", "left")

    if (shopkeep.lastblink < Date.now()-(5000+(32000*Math.random()))){
        document.querySelector(".leftEye").style.backgroundPosition = "0px -64px"
        document.querySelector(".leftEye").style.transform = "scaleX(1)"
        document.querySelector(".rightEye").style.backgroundPosition = "0px -64px"
        document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        shopkeep.lastblink = Date.now()

        if (["surprise"].includes(shopkeep.mood)){
            shopkeep.mood = randomListItem(["angry"])
        } else if (["sus"].includes(shopkeep.mood)){
            shopkeep.mood = randomListItem(["calm"])
        } else if (["angry", "fedup", "shock"].includes(shopkeep.mood)){
            shopkeep.mood = randomListItem(["calm"])
        } else if (["lookLeft", "lookRight"].includes(shopkeep.mood)){
            shopkeep.mood = randomListItem(["calm", "talkLeft"])
        } else if (["talkLeft", "talkRight"].includes(shopkeep.mood)){
            shopkeep.mood = randomListItem(["lookLeft", "lookRight", "calm"])
        } else {
            shopkeep.mood = randomListItem(["lookLeft", "lookRight", "calm", "talkLeft"])
        }

        shopkeepDialogueDisplay()
    } else if (shopkeep.lastblink < Date.now()-100) {
        if (shopkeep.mood == "calm"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px 0px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px 0px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "fedup"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px -64px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px -64px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "lookLeft"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px -128px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px -192px"
            document.querySelector(".rightEye").style.transform = "scaleX(1)"
        } else if (shopkeep.mood == "lookRight"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px -192px"
            document.querySelector(".leftEye").style.transform = "scaleX(-1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px -128px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "calm"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px 0px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px 0px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "angry"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px -320px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px -320px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "surprise"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px -256px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px -256px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "shock"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px -256px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px -256px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "sus"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px -384px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px -384px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "talkLeft"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px -448px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px 0px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "talkRight"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px 0px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px -448px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        } else if (shopkeep.mood == "glee"){
            document.querySelector(".leftEye").style.backgroundPosition = "0px -512px"
            document.querySelector(".leftEye").style.transform = "scaleX(1)"
            document.querySelector(".rightEye").style.backgroundPosition = "0px -512px"
            document.querySelector(".rightEye").style.transform = "scaleX(-1)"
        }
    }
}

function shopkeepDialogueDisplay(quiet = false){
    if (shopkeepDialogue[shopkeep.mood] != undefined && !quiet){
        document.querySelector(".shopText").innerHTML = renderStrings(textWrap(randomListItem(shopkeepDialogue[shopkeep.mood]), 20), "default2x")
        document.querySelector(".shopTextBubble").style.display = "block"
    } else {
        document.querySelector(".shopTextBubble").style.display = "none"
    }
}

shopkeepDialogueDisplay()