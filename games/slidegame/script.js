let player = {
    "pos": [0,0],
    "vel": [0,0],
    "lastclick": 0,
    "lastTime": 0,
    "timer": 0,
    "oobtimer": 0,
    "win": false,
    "start": false,
    "level": 0
}

let scores = {}

try {
    let save = JSON.parse(localStorage.getItem("slidegameScores"))
    if (save != null && save.length == undefined){
        scores = save
    }
} catch {}

function loadWorld(){
    document.querySelector(".world").innerHTML = ""
    for (let x = 0; x < world.length; x++){
        let object = document.createElement("div")

        object.style.position = "absolute"
        object.style.width = world[x].size[0] + "px"
        object.style.height = world[x].size[1] + "px"
        object.style.top = world[x].pos[1] + "px"
        object.style.left = world[x].pos[0] + "px"
        object.style.backgroundImage = `url(img/${world[x].img}.png)`
        object.style.zIndex = world[x].z!=undefined?world[x].z:0
        object.style.backgroundPosition = world[x].loop!=undefined?`${Math.floor(Math.random()*100)*world[x].loop}px ${Math.floor(Math.random()*100)*world[x].loop}px`:"0px 0px"
        object.className = "obj" + x

        document.querySelector(".world").appendChild(object)
    }
}

function getObj(x, y){
    let elements = document.elementsFromPoint(x, y)
    for (let z = 0; z < elements.length; z++){
        if (!isNaN(parseInt(document.elementsFromPoint(x, y)[z].className.slice(3)))){
            if (world[parseInt(document.elementsFromPoint(x, y)[z].className.slice(3))].type == "wall"){
                return NaN
            }

            return parseInt(document.elementsFromPoint(x, y)[z].className.slice(3))
        }
    }
    return NaN
}

function resetPlayer(){
    document.querySelector(".levels").style.display = "none"
    document.querySelector(".endUI").style.display = "none"
    loadWorld()

    changeParalaxType()

    replay = []
    player.replay = undefined
    player.replayCap = 0

    player.pos = [0,0]
    player.vel = [0,0]
    player.held = false
    player.timer = 0
    player.oobtimer = 0
    player.win = false
    player.start = 0
}

async function importLevelData(data=undefined){
    let save = ""
    if (data == undefined){
        try {
            save = await navigator.clipboard.readText()
        } catch {}
    } else {
        save = data
    }

    try {
        world = JSON.parse(atob(save))
    } catch {
        world = JSON.parse(atob("W3sibmFtZSI6IkljZSIsInNpemUiOlsiNTEyMDAwIiwiNTEyMDAwIl0sInBvcyI6WyItMjU2MDAwIiwiLTI1NjAwMCJdLCJncmlwIjoiMC4xNSIsImZyaWN0aW9uIjoiMC4yIiwiaW1nIjoiaWNlIiwieiI6IjAiLCJ0eXBlIjoidW5kZWZpbmVkIn1d"))
    }

    loadWorld()
    try {
        loadEditorObjects()
    } catch {}
}

function loadLevels(){
    document.querySelector(".levelsContainer").innerHTML = ""
    for (let x = 0; x < levels.length; x++){
        let object = document.createElement("div")

        object.style.width = "64px"
        object.style.height = "48px"
        object.style.paddingTop = "16px"
        object.style.margin = "10px"

        if (scores[levels[x].name] != undefined && scores[levels[x].name] < levels[x].timeToBeat){
            object.style.backgroundImage = "url(img/gold2x.png)"
            object.innerHTML = renderString(String(integerLength(x, 2)), "gold")
        } else if (scores[levels[x].name] != undefined){
            object.style.backgroundImage = "url(img/silver.png)"
            object.innerHTML = renderString(String(integerLength(x, 2)), "indent")
        } else {
            object.style.backgroundImage = "url(img/large_concrete_tiles.png)"
            object.innerHTML = renderString(String(integerLength(x, 2)), "indent")
        }

        object.onclick = ()=>{player.replay = undefined; player.level = x; importLevelData(levels[player.level].data); loadWorld(); resetPlayer(); document.querySelector(".levels").style.display = "none"}

        if (levels[x] != undefined){
            object.onmouseenter = ()=>{tooltip([integerLength(x, 2) + " - " + levels[x].name, "Time to beat: " + getDate(levels[x].timeToBeat-3600000, ["m", "s", "ms"]), "Best Time: " + (scores[levels[x].name]!=undefined?getDate(scores[levels[x].name]-3600000, ["m", "s", "ms"]):"None")], "default2x")}
        } else {
            object.onmouseenter = ()=>{tooltip(integerLength(x, 2) + " - Coming Eventually")}
        }

        object.onmouseleave = ()=>{tooltip()}

        document.querySelector(".levelsContainer").appendChild(object)
    }

    document.querySelector(".debug").style.display = "none"
    document.querySelector('.levels').style.display = 'block'
    document.querySelector('.endUI').style.display = 'none'
    document.querySelector('.UITitle').style.display = 'none'
}

function calcHypotenuse(a, b) {return Math.sqrt((a * a) + (b * b))}

function loadLeaderboard(){
    let options = {
        "period": NGIO.PERIOD_ALL_TIME,
        "limit": 10
    }

    let boardRender = []
    boardRender.push("")
    boardRender.push("")
    boardRender.push("")
    
    boardRender.push(levels[player.level].name)
    boardRender.push(" You: "+getDate(player.lastTime-3600000, ["m", "s", "ms"]))
    boardRender.push("Gold: "+getDate(levels[player.level].timeToBeat-3600000, ["m", "s", "ms"]))
    boardRender.push("")

    if (levels[player.level].timeToBeat > player.lastTime){
        boardRender.push("YOU GOT GOLD!")
    } else if (levels[player.level].timeToBeat+50 > player.lastTime){
        boardRender.push("YOU CAN GET THE GOLD!")
    } else if (levels[player.level].timeToBeat+250 > player.lastTime){
        boardRender.push("So Close To Gold!")
    } else {
        boardRender.push("You Got Silver")
    }

    boardRender.push("")
    boardRender.push("GLOBAL SCORES")
    boardRender.push("")
    
    try {
        NGIO.getScores(levels[player.level].board, options, function(onlinescores, board, options){
            for (let x = 0; x < 10; x++){
                if (x == 9){break}
                if (onlinescores[x] == undefined){
                    let rng = Math.floor((Math.random()*8)+4)
                    boardRender.push(" " + (x+1) + "." + renderDots(rng, "-") + renderDots(32-((" 0,--.---s").length+rng)) + "--.---s")
                } else {
                    boardRender.push(" " + (x+1) + "." + onlinescores[x].user.name + renderDots(32-(" 0," + onlinescores[x].user.name + formatDecimal(onlinescores[x].value/1000, 3) + "s").length) + formatDecimal(onlinescores[x].value/1000, 3) + "s")
                }
            }

            if (onlinescores[9] != undefined){
                boardRender.push("10." + onlinescores[9].user.name + renderDots(32-(" 0," + onlinescores[9].user.name + (onlinescores[9].value/1000) + "s").length) + (onlinescores[9].value/1000) + "s")
            } else {
                let rng = Math.floor((Math.random()*8)+4)
                boardRender.push("10." + renderDots(rng, "-") + renderDots(32-((" 0,--.---s").length+rng)) + "--.---s")
            }

            boardRender.push("")

            document.querySelector(".endUI").innerHTML = renderStrings(boardRender, "default2x")
            
            document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="exportReplay(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Save Replay", "default2x")}</div>`
            document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="resetPlayer(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Play Again", "default2x")}</div>`
            
            if (player.level != 99){
                document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="player.replay = undefined; player.level++; importLevelData(levels[player.level].data); loadWorld(); resetPlayer(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'; tooltip(integerLength(player.level+1, 2) + ' - ' + levels[player.level+1].name)" onmouseleave="currentCursorIcon = undefined; tooltip()">${renderString("Next Level", "default2x")}</div>`
            }

            if (player.level != 0){
                document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="player.replay = undefined; player.level--; importLevelData(levels[player.level].data); loadWorld(); resetPlayer(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'; tooltip(integerLength(player.level-1, 2) + ' - ' + levels[player.level-1].name)" onmouseleave="currentCursorIcon = undefined; tooltip()">${renderString("Last Level", "default2x")}</div>`
            }

            document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="loadLevels(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Level Select", "default2x")}</div>`
            document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="titleScreen(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Title Screen", "default2x")}</div>`
        })
    } catch {
        document.querySelector(".endUI").innerHTML = renderStrings(boardRender, "default2x")

        document.querySelector(".endUI").innerHTML += renderStrings(["Fetching scores", "", "If no scores appear you probably aren't", "logged into Newgrounds, please do that", "and try again, thank you :)","","The little icon in the TOP RIGHT", "will turn orange when you are online.", ""], "default2x")
        document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="loadLeaderboard(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Click here to retry leaderboard loading", "default2x")}</div>`
        
        document.querySelector(".endUI").innerHTML += renderString("", "default2x")

        document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="exportReplay(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Save Replay", "default2x")}</div>`
        document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="resetPlayer(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Play Again", "default2x")}</div>`
        
        if (player.level != 99){
            document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="player.replay = undefined; player.level++; importLevelData(levels[player.level].data); loadWorld(); resetPlayer(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'; tooltip(integerLength(player.level+1, 2) + ' - ' + levels[player.level+1].name)" onmouseleave="currentCursorIcon = undefined; tooltip()">${renderString("Next Level", "default2x")}</div>`
        }

        if (player.level != 0){
            document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="player.replay = undefined; player.level--; importLevelData(levels[player.level].data); loadWorld(); resetPlayer(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'; tooltip(integerLength(player.level-1, 2) + ' - ' + levels[player.level-1].name)" onmouseleave="currentCursorIcon = undefined; tooltip()">${renderString("Last Level", "default2x")}</div>`
        }

        document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="loadLevels(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Level Select", "default2x")}</div>`
        document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="titleScreen(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Title Screen", "default2x")}</div>`
    }

    document.querySelector(".endUI").innerHTML = renderStrings(boardRender, "default2x")

    document.querySelector(".endUI").innerHTML += renderStrings(["Fetching scores...", "", "", "This may take a moment...", "", "", "", "", "", ""], "default2x")
    
    document.querySelector(".endUI").innerHTML += renderString("", "default2x")

    document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="exportReplay(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Save Replay", "default2x")}</div>`
    document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="resetPlayer(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Play Again", "default2x")}</div>`
    
    if (player.level != 99){
        document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="player.replay = undefined; player.level++; importLevelData(levels[player.level].data); loadWorld(); resetPlayer(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'; tooltip(integerLength(player.level+1, 2) + ' - ' + levels[player.level+1].name)" onmouseleave="currentCursorIcon = undefined; tooltip()">${renderString("Next Level", "default2x")}</div>`
    }

    if (player.level != 0){
        document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="player.replay = undefined; player.level--; importLevelData(levels[player.level].data); loadWorld(); resetPlayer(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'; tooltip(integerLength(player.level-1, 2) + ' - ' + levels[player.level-1].name)" onmouseleave="currentCursorIcon = undefined; tooltip()">${renderString("Last Level", "default2x")}</div>`
    }

    document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="loadLevels(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Level Select", "default2x")}</div>`
    document.querySelector(".endUI").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="titleScreen(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Title Screen", "default2x")}</div>`

    document.querySelector(".endUI").style.display = "block"
    document.querySelector(".debug").style.display = "none"
    return
}

async function loadReplay(data=undefined){
    if (data == undefined){
        let replay = await navigator.clipboard.readText()
        data = JSON.parse(atob(replay))
        document.querySelector(".UITitle").style.display = "none"
    } else {
        data = JSON.parse(atob(data))
    }

    player.replay = 0; player.timer = 0

    player.start = true
    player.win = 1000

    importLevelData(levels[data.level].data)
    loadWorld()

    replay = data.data
    player.level = data.level
    player.replayCap = data.time

    player.replay = 0; player.timer = 0
    replay = data.data

    document.querySelector(".UILeft").style.display = "block"
}

function exportReplay(){
    let data = upgradeReplay(btoa(JSON.stringify({"time":player.lastTime,"level":player.level,"data":replay})))
    let filename = `slidegame_${integerLength(player.level, 2)}_replay.txt`
    let type = "txt"
    var file = new Blob([data], {type: type});
    if (window.navigator.msSaveOrOpenBlob) // IE10+
        window.navigator.msSaveOrOpenBlob(file, filename);
    else { // Others
        var a = document.createElement("a"),
        url = URL.createObjectURL(file);
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(function() {
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);  
        }, 0); 
    }
}

function upgradeReplay(data){
    data = JSON.parse(atob(data))

    let newData = {
        "time": data.time,
        "level": data.level,
        "data": []
    }

    for (let x = 0; x < data.data.length; x++){
        if (newData.data.length == 0 || x == data.data.length-1 || (newData.data[newData.data.length-1].t+50 < (data.data[x].time!=undefined?data.data[x].time:data.data[x].t))){
            try {
                newData.data.push({"x":Math.round(data.data[x].pos[0]),"y":Math.round(data.data[x].pos[1]),"t":data.data[x].time!=undefined?data.data[x].time:data.data[x].t})
            } catch {
                newData.data.push({"x":Math.round(data.data[x].x),"y":Math.round(data.data[x].y),"t":data.data[x].time!=undefined?data.data[x].time:data.data[x].t})
            }
        }
    }

    return btoa(JSON.stringify(newData))
}

function titleScreen(){
    document.querySelector(".UITitle").style.display = "block"
    document.querySelector(".endUI").style.display = "none"
    document.querySelector(".levels").style.display = "none"
    document.querySelector(".UILeft").style.display = "none"
    document.querySelector(".debug").style.display = "none"

    if (player.replay == undefined){
        player.replay = 0; player.timer = 0
        loadReplay(randomListItem(replays))
    }

    checkCompletionStatus()
}

function randomListItem(list){
    return list[Math.floor(Math.random()*list.length)]
}

function moveParalax(pos){
    document.querySelector(".bgParalax0").style.backgroundPosition = (-pos[0]/3) + "px " + (-pos[1]/3) + "px"
    document.querySelector(".bgParalax1").style.backgroundPosition = (-pos[0]/8) + "px " + (-pos[1]/8) + "px"
    document.querySelector(".bgParalax2").style.backgroundPosition = (-pos[0]/14) + "px " + (-pos[1]/14) + "px"
    document.querySelector(".bgParalax3").style.backgroundPosition = (-pos[0]/20) + "px " + (-pos[1]/26) + "px"

    if (document.querySelector(".debug").style.opacity == "0"){
        document.querySelector(".bgParalax0").style.backgroundPosition = `${(Math.sin(Date.now()/1000)*8192)/3}px ${(Math.cos(Date.now()/1000)*8192)/3}px`
        document.querySelector(".bgParalax1").style.backgroundPosition = `${(Math.sin(Date.now()/1000)*8192)/8}px ${(Math.cos(Date.now()/1000)*8192)/8}px`
        document.querySelector(".bgParalax2").style.backgroundPosition = `${(Math.sin(Date.now()/1000)*8192)/14}px ${(Math.cos(Date.now()/1000)*8192)/14}px`
        document.querySelector(".bgParalax3").style.backgroundPosition = `${(Math.sin(Date.now()/1000)*8192)/26}px ${(Math.cos(Date.now()/1000)*8192)/26}px`
    }
}

function changeParalaxType(){
    let backgrounds = [
        "grid",
        "highway",
        "anti_highway",
        "flingway",
        "anti_flingway",
        "dots",
        "squares",
        "NASA",
        "dense",
        "deltarune_battle",
    ]

    document.querySelector(".bgParalax0").style.backgroundImage = `url(img/bg/${randomListItem(backgrounds)}/layer1.png)`
    document.querySelector(".bgParalax1").style.backgroundImage = `url(img/bg/${randomListItem(backgrounds)}/layer2.png)`
    document.querySelector(".bgParalax2").style.backgroundImage = `url(img/bg/${randomListItem(backgrounds)}/layer3.png)`
    document.querySelector(".bgParalax3").style.backgroundImage = `url(img/bg/${randomListItem(backgrounds)}/layer4.png)`
}

function checkCompletionStatus(){
    let golds = 0
    let silvers = 0
    for (let x = 0; x < 100; x++){
        if (scores[levels[x].name] != undefined){
            silvers++
        }

        if (levels[x].timeToBeat > scores[levels[x].name]){
            golds++
        }
    }

    for (let x = 0; x < 10; x++){
        if ((x+1)*10 <= golds){
            unlockMedal(89682 + x)
        }
    }

    document.querySelector(".logoSilver").style.width = 4+(5.12*silvers) + "px"
    document.querySelector(".logoGold").style.width = 4+(5.12*golds) + "px"
}

function cinematicMode(){
    document.querySelector(".UILeft").style.opacity = "0"
    document.querySelector(".ngIcon").style.opacity = "0"
    document.querySelector(".debug").style.opacity = "0"
    document.querySelector(".cursor").style.opacity = "0"
    document.querySelector(".cursorIcon").style.opacity = "0"
    document.querySelector(".cursorTooltip").style.opacity = "0"
    document.querySelector(".cursorGhost").style.opacity = "0"
}

player.lastB = 0

let replay = []
let tick = Date.now()
function gameloop(){
    try {
    d = (Date.now()-tick)/1000
    tick = Date.now()

    d = d > 0.1 ? 0.1 : d

    if (key.r && !held.r && (player.debug || document.querySelector(".UITitle").style.display != "block")){
        held.r = true
        resetPlayer()
        return
    }

    if (key.p && !held.p && !player.debug){
        held.p = true
        window.open("editor.html")
    }

    if (key.l && !held.l && !player.debug){
        held.l = true
        if (document.querySelector(".levels").style.display != "block"){
            loadLevels()
        } else {
            document.querySelector(".levels").style.display = "none"
            if (player.replay != undefined){
                titleScreen()
            }
        }
    }

    if ((key.b || document.querySelector(".debug").style.opacity == "0") && player.lastB+250 < Date.now()){
        player.lastB = Date.now()
        changeParalaxType()
    }

    if (player.replay != undefined){
        player.timer += d*1000

        let timer = [player.level!=-1?levels[player.level].name:"Custom Level", getDate(player.timer-3600000, ["m", "s", "ms"])]

        if (player.replayCap != undefined){
            if (player.timer >= player.replayCap){
                timer[1] = getDate(player.replayCap-3600000, ["m", "s", "ms"])
            }
        } else {
            if (player.timer >= replay[replay.length-1].t-1000){
                timer[1] = "~" + getDate(replay[replay.length-1].t-3601000, ["m", "s", "ms"])
            }
        }

        if (document.querySelector(".UITitle").style.display != "none" || document.querySelector(".endUI").style.display != "none" || document.querySelector(".levels").style.display != "none"){
            document.querySelector(".UILeft").style.display = "none"
            document.querySelector(".UIReplay").style.display = "none"
        } else {
            document.querySelector(".UILeft").innerHTML = renderStrings(["", (player.level!=-1&&levels[player.level].author!=undefined?levels[player.level].author:"Unknown") + "'s"])
            document.querySelector(".UILeft").innerHTML += renderStrings(timer, "default2x", "centre")

            document.querySelector(".UIReplay").style.display = "block"
        }

        try {
            if (replay[player.replay] == undefined){
                player.replay = 0; player.timer = 0
            }

            while ((replay[player.replay].t != undefined && Math.floor(replay[player.replay].t) < Math.floor(player.timer))||(replay[player.replay].time != undefined && replay[player.replay].time < player.timer)){
                player.replay++
            }
        } catch {
            if (player.replay == 0){
                resetPlayer(); return
            }

            document.querySelector(".world").style.transition = ""

            player.replay = 0; player.timer = 0
            
            changeParalaxType()
            
            document.querySelector(".world").style.transition = ""
            document.querySelector(".bgParalax0").style.transition = ""
            document.querySelector(".bgParalax1").style.transition = ""
            document.querySelector(".bgParalax2").style.transition = ""
            document.querySelector(".bgParalax3").style.transition = ""

            if (document.querySelector(".UITitle").style.display != "none"){
                let newReplay = randomListItem(replays)

                while (JSON.parse(atob(newReplay)).level == player.level){
                    newReplay = randomListItem(replays)
                }
                
                loadReplay(newReplay)
                document.querySelector(".titleSplash").innerHTML = renderString(randomListItem(titleSplashes), "default2x", "centre", randomListItem(textEffects))
                document.querySelector(".UILeft").style.display = "none"
            }
        }

        let t = (replay[1].time!=undefined?replay[1].time:replay[1].t)

        if (replay[player.replay].pos != undefined){
            document.querySelector(".world").style.left = -replay[player.replay].pos[0] + "px"
            document.querySelector(".world").style.top = -replay[player.replay].pos[1] + "px"

            moveParalax(replay[player.replay].pos)
        } else {
            document.querySelector(".world").style.left = -replay[player.replay].x + "px"
            document.querySelector(".world").style.top = -replay[player.replay].y + "px"

            moveParalax([replay[player.replay].x, replay[player.replay].y])
        }

        if (replay[1].t > 50){
            setTimeout(()=>{
                document.querySelector(".world").style.transition = "left 0.05s linear, top 0.05s linear"
                document.querySelector(".bgParalax0").style.transition = "background-position 0.05s linear"
                document.querySelector(".bgParalax1").style.transition = "background-position 0.05s linear"
                document.querySelector(".bgParalax2").style.transition = "background-position 0.05s linear"
                document.querySelector(".bgParalax3").style.transition = "background-position 0.05s linear"
            }, 10)
        }

        renderCursor(mouse.pos)

        renderTextEffects()
        return
    } else if (player.win == false && player.start == true && player.replay == undefined){
        player.timer += d*1000

        if (replay.length == 0 || replay[replay.length-1].t+50 < player.timer){
            replay.push({"x":Math.round(player.pos[0]),"y":Math.round(player.pos[1]),"t":player.timer})
        }
    } else if (player.win != false && player.win <= 1000){
        player.win += d*1000
        player.timer += d*1000

        if (player.win >= 1000){
            replay.push({"x":Math.round(player.pos[0]),"y":Math.round(player.pos[1]),"t":player.timer})
            player.replay = 0; player.timer = 0
            loadLeaderboard()
        } else if (replay[replay.length-1].t+50 < player.timer){
            replay.push({"x":Math.round(player.pos[0]),"y":Math.round(player.pos[1]),"t":player.timer})
        }
    }

    document.querySelector(".world").style.transition = ""
    document.querySelector(".bgParalax0").style.transition = ""
    document.querySelector(".bgParalax1").style.transition = ""
    document.querySelector(".bgParalax2").style.transition = ""
    document.querySelector(".bgParalax3").style.transition = ""

    let timer = [player.level!=-1?levels[player.level].name:"Custom Level", getDate(player.timer-3600000, ["m", "s", "ms"])]

    if (player.oobtimer != 0){
        if (player.win == false){
            timer.push("")
            timer.push("OUT OF BOUNDS!")
            timer.push(formatDecimal((5-player.oobtimer), 3))
        }
        document.querySelector(".debug").style.backgroundImage = "url(img/warning.png)"
    } else {
        document.querySelector(".debug").style.backgroundImage = ""
    }

    if (player.win == false){
        document.querySelector(".UILeft").innerHTML = renderStrings(["", (player.level!=-1&&levels[player.level].author!=undefined?levels[player.level].author:"Unknown") + "'s"])
        document.querySelector(".UILeft").innerHTML += renderStrings(timer, "default2x", "centre")
    }

    let debug = []
    let hitbox = 16

    let painPoints = [
        getObj(document.body.clientWidth/2, document.body.clientHeight/2), // C 0
        getObj(document.body.clientWidth/2, (document.body.clientHeight/2)-hitbox), // T 1
        getObj((document.body.clientWidth/2)+hitbox, document.body.clientHeight/2), // R 2
        getObj(document.body.clientWidth/2, (document.body.clientHeight/2)+hitbox), // B 3
        getObj((document.body.clientWidth/2)-hitbox, document.body.clientHeight/2), // L 4
        getObj((document.body.clientWidth/2)+(hitbox/1.7), (document.body.clientHeight/2)-(hitbox/1.7)), // TR 5
        getObj((document.body.clientWidth/2)+(hitbox/1.7), (document.body.clientHeight/2)+(hitbox/1.7)), // BR 6
        getObj((document.body.clientWidth/2)-(hitbox/1.7), (document.body.clientHeight/2)+(hitbox/1.7)), // BL 7
        getObj((document.body.clientWidth/2)-(hitbox/1.7), (document.body.clientHeight/2)-(hitbox/1.7)) // TL 8
    ]

    if (player.oobtimer < 0.1 && Math.round(Math.abs(player.vel[0])+Math.abs(player.vel[1])) < 1000){
        if (isNaN(painPoints[1]) && player.vel[1] > -1000){ // || isNaN(painPoints[5]) || isNaN(painPoints[8])
            player.vel[1] = (Math.abs(player.vel[1]))
        }

        if (isNaN(painPoints[2]) && player.vel[0] < 1000){ // || isNaN(painPoints[5]) || isNaN(painPoints[6])
            player.vel[0] = -(Math.abs(player.vel[0]))
        }

        if (isNaN(painPoints[3]) && player.vel[1] < 1000){ // || isNaN(painPoints[6]) || isNaN(painPoints[7])
            player.vel[1] = -(Math.abs(player.vel[1]))
        }

        if (isNaN(painPoints[4]) && player.vel[0] > -1000){ // || isNaN(painPoints[7]) || isNaN(painPoints[8])
            player.vel[0] = (Math.abs(player.vel[0]))
        }
    }

    for (let x = 0; x < painPoints.length; x++){
        if (!isNaN(painPoints[x])){
            player.oobtimer = 0

            if (world[painPoints[x]].type == "finish" && player.win == false){
                if (player.win == false && player.level != -1 && Math.floor(player.timer) >= 100){
                    if (scores[levels[player.level].name] == undefined || player.timer < scores[levels[player.level].name]){
                        scores[levels[player.level].name] = player.timer
                    }

                    localStorage.setItem("slidegameScores", JSON.stringify(scores))

                    if (!offline){
                        if (scores[levels[player.level].name] < levels[player.level].timeToBeat){
                            unlockMedal(levels[player.level].medal)
                        }

                        try {
                            NGIO.postScore(levels[player.level].board, Math.floor(player.timer), function(){})
                        } catch {}
                    }
                }

                player.win = 1

                player.lastTime = player.timer

                if (!offline){
                    let golds = 0
                    for (let y = 0; y < 100; y++){
                        if (levels[y].timeToBeat > scores[levels[y].name]){
                            golds++
                        }
                    }

                    for (let y = 0; y < 10; y++){
                        if ((y+1)*10 <= golds){
                            unlockMedal(89682 + y)
                        }
                    }
                }
            }
            break
        }

        if (x == painPoints.length-1){
            player.oobtimer += d
            if (player.oobtimer >= 5 && player.win == false){
                resetPlayer()
            }
        }
    }

    // if (!isNaN(painPoints[0])){
    //     player.vel[0] = player.vel[0] - (player.vel[0]*world[painPoints[0]].friction*d)
    //     player.vel[1] = player.vel[1] - (player.vel[1]*world[painPoints[0]].friction*d)
    // }

    for (let x = 0; x < painPoints.length; x++){
        if (!isNaN(painPoints[x])){
            player.vel[0] -= (player.vel[0]*world[painPoints[x]].friction*d/painPoints.length)
            player.vel[1] -= (player.vel[1]*world[painPoints[x]].friction*d/painPoints.length)
        }
    }

    renderCursor(mouse.pos)
    if (document.querySelector(".levels").style.display == "block"){
        document.querySelector(".debug").style.display = "none"
        document.querySelector(".endUI").style.display = "none"
        document.querySelector(".UILeft").style.display = "none"

        return
    }

    if (document.querySelector(".endUI").style.display != "block"){
        document.querySelector(".debug").style.display = "block"
        document.querySelector(".UILeft").style.display = "block"
    }

    document.querySelector(".world").style.left = -player.pos[0] + "px"
    document.querySelector(".world").style.top = -player.pos[1] + "px"

    moveParalax(player.pos)

    player.pos[0] += player.vel[0]*d
    player.pos[1] += player.vel[1]*d

    let dist = [(document.body.clientWidth/2) - mouse.pos[0], (document.body.clientHeight/2) - mouse.pos[1]]

    let rot = Math.atan2(dist[1], dist[0])

    let clickPos = [(document.body.clientWidth/2)-(256*Math.cos(rot)), (document.body.clientHeight/2)-(256*Math.sin(rot))]

    if (key.Alt && calcHypotenuse(dist[0], dist[1]) < 256){
        clickPos = [(document.body.clientWidth/2)+dist[0], (document.body.clientHeight/2)+dist[1]]
    } else if (key.Alt){
        clickPos = [(document.body.clientWidth/2)+(256*Math.cos(rot)), (document.body.clientHeight/2)+(256*Math.sin(rot))]
    }

    let over = getObj(mouse.pos[0], mouse.pos[1])
    
    if (document.querySelector(".endUI").style.display != "block"){
        if (calcHypotenuse(dist[0], dist[1]) > 256){
            over = getObj(clickPos[0], clickPos[1])
            document.querySelector(".cursorGhost").style.left = mouse.pos[0]-4 + "px"
            document.querySelector(".cursorGhost").style.top = mouse.pos[1]-4 + "px"

            renderCursor(clickPos)
        } else if (key.Alt){
            //clickPos = mouse.pos
            document.querySelector(".cursorGhost").style.left = mouse.pos[0]-4 + "px"
            document.querySelector(".cursorGhost").style.top = mouse.pos[1]-4 + "px"

            renderCursor(clickPos)
        } else {
            clickPos = mouse.pos
            document.querySelector(".cursorGhost").style.left = "-8px"
            document.querySelector(".cursorGhost").style.top = "-8px"

            renderCursor(mouse.pos)
        }

        if (!isNaN(over)){
            currentCursorIcon = "grab"

            if (key.Shift){
                tooltip([world[over].name, (world[over].grip*100) + "% Grip", (world[over].friction*100) + "% Friction"])
            } else {
                tooltip()
            }

            if (mouse.click != 0 && Date.now()-player.lastclick >= 100 && !player.win){
                player.start = true
                player.lastclick = Date.now()
                player.vel[0] += (clickPos[0]-(document.body.clientWidth/2))*world[over].grip
                player.vel[1] += (clickPos[1]-(document.body.clientHeight/2))*world[over].grip
            } else if (mouse.click == 0){
                player.held = false
            }

            debug.push("Grab Speed: " + Math.round(Math.abs((clickPos[0]-(document.body.clientWidth/2))*world[over].grip)+Math.abs((clickPos[1]-(document.body.clientHeight/2))*world[over].grip)) + "u")
        } else {
            if (key.Shift){
                tooltip(["Out Of Bounds!", "No Grip", "No Friction"])
            } else {
                tooltip()
            }
            currentCursorIcon = "no"
        }
    } else {
        document.querySelector(".cursorGhost").style.left = "-8px"
        document.querySelector(".cursorGhost").style.top = "-8px"
    }

    debug.push("Speed: " + Math.round(Math.abs(player.vel[0])+Math.abs(player.vel[1])) + "u/s")
    debug.push("cam TLX: " + Math.round(player.pos[0]))
    debug.push("cam TLY: " + Math.round(player.pos[1]))
    debug.push("cam TLX (round 32): " + Math.round(player.pos[0]/32)*32)
    debug.push("cam TLY (round 32): " + Math.round(player.pos[1]/32)*32)

    if (player.debug){
        document.querySelector(".debug").innerHTML = renderStrings(debug, "default", "left")
    } else {
        document.querySelector(".debug").innerHTML = ""
    }

    renderTextEffects()
    } catch (e){
        document.querySelector(".UIDebug").innerHTML = renderString(e, "default", "left")
    }
}