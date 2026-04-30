function loadEditorObjects(){
    document.querySelector(".objectList").innerHTML = ""
    for (let x = 0; x < world.length; x++){
        let object = document.createElement("details")

        object.style.backgroundImage = `url(img/${world[x].img}.png)`
        object.innerHTML = `
            <summary>Obj${x}: ${world[x].name}</summary>
            <div>Name:<br><input type="text" value="${world[x].name}"></div>
            <details class="roundUI">
                <summary>Placement</summary>
                <div>Width:<br><input type="number" step="32" value="${world[x].size[0]}"><br>Height:<br><input type="number" step="32" value="${world[x].size[1]}"></div>
                <div>X position:<br><input type="number" step="32" value="${world[x].pos[0]}"><br>Y position<br><input type="number" step="32" value="${world[x].pos[1]}"></div>
            </details>
            <details class="roundUI">
                <summary>Properties</summary>
                Grip:<br><input type="number" value="${world[x].grip}">
                <br>Friction:<br><input type="number" value="${world[x].friction}">
                <br>Z:<br><input type="number" value="${world[x].z!=undefined?world[x].z:0}">
                <br>Type:<br><input type="text" value="${world[x].type}">
            </details>
            <details class="roundUI">
                <summary>Visuals</summary>
                Texture:<br><input type="text" value="${world[x].img}">
                <br>Texture Randomization:<br><input type="number" value="${world[x].loop}">
            </details>
            <button onclick="this.parentElement.remove()">DELETE THIS OBJECT</button>`

        object.className = "eobj" + x + " roundUI"

        document.querySelector(".objectList").appendChild(object)
    }
}

loadEditorObjects()

function addEditorObject(preset = "large_concrete_tiles"){
    const presets = {
        "large_concrete_tiles": {
            "name": "Concrete Tiles",
            "img": "large_concrete_tiles",
            "loop": "64",
            "grip": "0.8",
            "friction": "2.5"
        },
        "concrete_tiles": {
            "name": "Concrete Tiles",
            "img": "concrete_tiles",
            "loop": "32",
            "grip": "0.8",
            "friction": "2.5"
        },
        "large_ice": {
            "name": "Ice",
            "img": "ice",
            "loop": "256",
            "grip": "0.15",
            "friction": "0.2"
        },
        "ice": {
            "name": "Ice",
            "img": "128_ice",
            "loop": "128",
            "grip": "0.15",
            "friction": "0.2"
        },
        "small_ice": {
            "name": "Ice",
            "img": "64_ice",
            "loop": "64",
            "grip": "0.15",
            "friction": "0.2"
        },
        "smooth_ice": {
            "name": "Smooth Ice",
            "img": "smooth_ice",
            "loop": "256",
            "grip": "0.05",
            "friction": "0.05"
        },
        "finishLine": {
            "name": "Finish Line",
            "img": "finishLine",
            "loop": "0",
            "grip": "1",
            "friction": "0",
            "type": "finish"
        },
        "goop": {
            "name": "The Goop",
            "img": "goop",
            "loop": "32",
            "grip": "1",
            "friction": "10"
        },
        "accelerant": {
            "name": "Accelerant",
            "img": "accelerant",
            "loop": "256",
            "grip": "1",
            "friction": "-1"
        },
        "anti_large_concrete_tiles": {
            "name": "Concrete Tiles",
            "img": "anti_large_concrete_tiles",
            "loop": "64",
            "grip": "-0.8",
            "friction": "2.5"
        },
        "anti_concrete_tiles": {
            "name": "Concrete Tiles",
            "img": "anti_concrete_tiles",
            "loop": "32",
            "grip": "-0.8",
            "friction": "2.5"
        },
        "anti_large_ice": {
            "name": "Ice",
            "img": "anti_ice",
            "loop": "256",
            "grip": "-0.15",
            "friction": "0.2"
        },
        "anti_ice": {
            "name": "Ice",
            "img": "anti_128_ice",
            "loop": "128",
            "grip": "-0.15",
            "friction": "0.2"
        },
        "anti_small_ice": {
            "name": "Ice",
            "img": "anti_64_ice",
            "loop": "64",
            "grip": "-0.15",
            "friction": "0.2"
        },
        "anti_smooth_ice": {
            "name": "Smooth Ice",
            "img": "anti_smooth_ice",
            "loop": "256",
            "grip": "-0.05",
            "friction": "0.05"
        },
        "anti_finishLine": {
            "name": "Finish Line",
            "img": "anti_finishLine",
            "loop": "0",
            "grip": "-1",
            "friction": "0",
            "type": "finish"
        },
        "anti_goop": {
            "name": "The Goop",
            "img": "anti_goop",
            "loop": "32",
            "grip": "-1",
            "friction": "10"
        },
        "anti_accelerant": {
            "name": "Accelerant",
            "img": "anti_accelerant",
            "loop": "256",
            "grip": "-1",
            "friction": "-1"
        }
    }
    let object = document.createElement("details")

    object.style.backgroundImage = `url(img/${presets[preset].img}.png)`
    object.className = "eobjNEW roundUI"

    object.innerHTML = `
        <summary>Obj${world.length-1}: ${presets[preset].name}</summary>
        <div>Name:<br><input type="text" value="${presets[preset].name}"></div>
        <details class="roundUI">
            <summary>Placement</summary>
            <div>Width:<br><input type="number" step="32" value="256"><br>Height:<br><input type="number" step="32" value="256"></div>
            <div>X position:<br><input type="number" step="32" value="${Math.round(player.pos[0]/32)*32}"><br>Y position<br><input type="number" step="32" value="${Math.round(player.pos[1]/32)*32}"></div>
        </details>
        <details class="roundUI">
            <summary>Properties</summary>
            Grip:<br><input type="number" value="${presets[preset].grip}">
            <br>Friction:<br><input type="number" value="${presets[preset].friction}">
            <br>Z:<br><input type="number" value="0">
            <br>Type:<br><input type="text" value="${presets[preset].type}">
        </details>
        <details class="roundUI">
            <summary>Visuals</summary>
            Texture:<br><input type="text" value="${presets[preset].img}">
            <br>Texture Randomization:<br><input type="number" value="${presets[preset].loop}">
        </details>
        <button onclick="this.parentElement.remove()">DELETE THIS OBJECT</button>`
    document.querySelector(".objectList").appendChild(object)
}

function exportLevelData(){
    let data = btoa(JSON.stringify(world))
    let filename = "my_Slidegame_Level.txt"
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

function buildEditorObjects(){
    world = []
    let children = document.querySelector(".objectList").children
    for (let x = 0; x < children.length; x++){
        let object = {}

        // "size": [256, 256],
        // "pos": [1024+128, 128],
        // "grip": 0,
        // "friction": 0,
        // "img": "wall",
        // "name": "Wall",
        // "type": "wall"
        
        object.name = children[x].children[1].children[1].value
        object.size = [children[x].children[2].children[1].children[1].value, children[x].children[2].children[1].children[4].value]
        object.pos = [children[x].children[2].children[2].children[1].value, children[x].children[2].children[2].children[4].value]
        object.grip = children[x].children[3].children[2].value
        object.friction = children[x].children[3].children[5].value
        object.z = children[x].children[3].children[8].value
        object.type = children[x].children[3].children[11].value
        object.img = children[x].children[4].children[2].value
        object.loop = children[x].children[4].children[5].value

        world.push(object)
    }
}

player.level = -1
player.debug = true