importLevelData(levels[0].data)

setInterval(gameloop, 1000/144)

changeParalaxType()

document.querySelector(".UITitle").innerHTML = renderStrings(["", "", ""], "default2x")
document.querySelector(".UITitle").innerHTML += `<div style="width: 520px; height: 104px; margin: auto; background-image: url(img/logo_outline.png); background-size: cover; image-rendering: optimizeQuality;"><div class="logoSilver" style="width: 520px; height: 104px; margin-bottom: -104px; background-image: url(img/logoSilver.png); background-size: cover; image-rendering: optimizeQuality;"></div><div class="logoGold" style="width: 520px; height: 104px; background-image: url(img/logoGold.png); background-size: cover; image-rendering: optimizeQuality;"></div></div>`
document.querySelector(".UITitle").innerHTML += renderString("", "default2x")
document.querySelector(".UITitle").innerHTML += `<div class="titleSplash">${renderString(randomListItem(titleSplashes), "default2x", "centre", randomListItem(textEffects))}</div>`
document.querySelector(".UITitle").innerHTML += renderStrings(renderDots(16, " ").split(""), "default2x")

document.querySelector(".UITitle").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined" onclick="loadLevels();">${renderString("Level Select", "default2x")}</div>`
document.querySelector(".UITitle").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined" onclick="loadReplay(); currentCursorIcon = undefined">${renderString("View a Replay", "default2x")}</div>`
document.querySelector(".UITitle").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined" onclick="window.open('editor.html'); currentCursorIcon = undefined">${renderString("Level Editor", "default2x")}</div>`
document.querySelector(".UITitle").innerHTML += `<div style="width: 64px; height: 64px; background-image: url(img/signature.png); margin: auto; background-size: cover; image-rendering: optimizeQuality;"></div>`

document.querySelector(".UIReplay").innerHTML = renderStrings(renderDots(24, " ").split(""), "default2x")
document.querySelector(".UIReplay").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined" onclick="loadLevels();">${renderString("Level Select", "default2x")}</div>`
document.querySelector(".UIReplay").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined" onclick="loadReplay(); currentCursorIcon = undefined">${renderString("View Another Replay", "default2x")}</div>`
document.querySelector(".UIReplay").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="titleScreen(); currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Title Screen", "default2x")}</div>`

document.querySelector(".levels").innerHTML += `<div style="background-color: #000000aa; margin-bottom: 16px" onclick="document.querySelector('.levels').style.display = 'none'; if (player.replay != undefined){titleScreen()}; currentCursorIcon = undefined" onmouseenter="currentCursorIcon = 'point'" onmouseleave="currentCursorIcon = undefined">${renderString("Back", "default2x")}</div>`

loadReplay(randomListItem(replays))

checkCompletionStatus()

let loaded = 0

for (let y = 0; y < textures.length; y++){
    let temp = document.createElement("div")
    temp.style.backgroundColor = "#00f"
    temp.style.width = "64px"
    temp.style.height = "64px"
    temp.className = "texturebuffer" + y
    document.querySelector(".loadingDisp").appendChild(temp)
    
    let image = new Image()
    image.onload = function () {
        document.querySelector(".texturebuffer" + y).style.backgroundColor = "#0f0"
        loaded++
    }

    image.onerror = function () {
        document.querySelector(".texturebuffer" + y).style.backgroundColor = "#f00"
        loaded++
    }

    image.src = textures[y]
}

let loadloop = setInterval(()=>{
    console.log(loaded + "/" + textures.length)
    if (loaded == textures.length){
        loadReplay(randomListItem(replays))
        document.querySelector(".UILoad").style.display = "none"
        clearInterval(loadloop)
    }
},100)