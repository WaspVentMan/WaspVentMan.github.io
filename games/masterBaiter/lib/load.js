let loaded = 0

for (let y = 0; y < textures.length; y++){
    let temp = document.createElement("div")
    temp.style.backgroundColor = "#000"
    temp.style.width = "32px"
    temp.style.height = "32px"
    temp.className = "texturebuffer" + y
    document.querySelector(".loadingDisp").appendChild(temp)
    
    let image = new Image()
    image.onload = function () {
        document.querySelector(".texturebuffer" + y).style.backgroundColor = "#fff"
        loaded++
    }

    image.onerror = function () {
        document.querySelector(".texturebuffer" + y).style.backgroundColor = "#000"
        loaded++
    }

    image.src = textures[y]
}

let loadloop = setInterval(()=>{
    console.log(loaded + "/" + textures.length)
    if (loaded == textures.length){
        document.querySelector(".UILoad").style.display = "none"
        clearInterval(loadloop)
    }
},100)