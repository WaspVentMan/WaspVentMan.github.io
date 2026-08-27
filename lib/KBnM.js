let key = {}
let held = {}
let mouse = {"click": false, "pos": [0,0], "offset": [0,0], "over": "", "lastOver": ""}
let gamepads = {}
let gamepadEnabled = false
const cursorTooltip = document.querySelector(".cursorTooltip")
const cursorIcon = document.querySelector(".cursorIcon")
const cursor = document.querySelector(".cursor")
const cursorHealth = document.querySelector(".cursorHealthBarContainer")

const cursorIcons = {
    "grab": 16,
    "grab2": 23,
    "grabPeak": 19,
    "look": 18,
    "move": 19,
    "point": 16,
    "talk": 17,
    "no": 19,
    "time": 19,
    "timeMove": 29
}
let currentCursorIcon = undefined

onmousemove = (e)=>{mouse.pos = [e.clientX, e.clientY]}

let cursorStyle = 16

function renderCursor(pos){
    if (player.health.cursor <= 0 || player.health.puck <= 0){
        cursorHealth.style.display = "none"
        cursor.style.display = "none"
        cursorIcon.style.display = "none"
        cursorTooltip.style.display = "none"
        document.querySelector(".cursorGhost").style.display = "none"
        document.querySelector(".puckHealthBarContainer").style.display = "none"
    } else {
        cursor.style.display = "block"
        cursor.style.width = cursorStyle + "px"
        cursor.style.height = cursorStyle + "px"

        document.querySelector(".cursorGhost").style.width = cursorStyle + "px"
        document.querySelector(".cursorGhost").style.height = cursorStyle + "px"

        cursorTooltip.style.display = "block"
        let tooltipRect = cursorTooltip.getBoundingClientRect()

        if (tooltipRect.width == 2){
            cursorTooltip.style.display = "none"
        } else {
            cursorTooltip.style.display = "block"
        }

        if (currentCursorIcon != undefined){
            cursorIcon.style.display = "block"
            cursorIcon.style.backgroundImage = `url(img/cursor/${currentCursorIcon}.png)`
            cursorIcon.style.width = cursorIcons[currentCursorIcon] + "px"
            cursorIcon.style.height = cursorIcons[currentCursorIcon] + "px"
        } else {
            cursorIcon.style.display = "none"
        }

        if (
            pos[0] >= (document.body.clientWidth/2)-64 &&
            pos[0] <= (document.body.clientWidth/2)+64 &&
            pos[1] >= (document.body.clientHeight/2)-64 &&
            pos[1] <= (document.body.clientHeight/2)+64 &&
            false
        ){
            cursor.style.left = pos[0]-(cursorStyle/2) + "px"
            cursor.style.top = pos[1]-(cursorStyle/2) + "px"
            cursor.style.transform = ""
            cursor.style.backgroundImage = `url(img/cursor/${cursorStyle}cursorC.png)`

            cursorTooltip.style.left = pos[0]-(tooltipRect.width/2) + "px"
            cursorTooltip.style.top = pos[1]+(cursorStyle/2)+(currentCursorIcon!=undefined?cursorIcons[currentCursorIcon]-1:0) + "px"

            if (currentCursorIcon != undefined){
                cursorIcon.style.left = pos[0]-(cursorIcons[currentCursorIcon]/2) + "px"
                cursorIcon.style.top = pos[1]+(cursorStyle/2) + "px"
            }
        } else {
            //cursor sprite control
            if (
                pos[0] >= (document.body.clientWidth/2)-(Math.abs(pos[1]-(document.body.clientHeight/2))/2) &&
                pos[0] <= (document.body.clientWidth/2)+(Math.abs(pos[1]-(document.body.clientHeight/2))/2)
            ){
                cursor.style.backgroundImage = `url(img/cursor/${cursorStyle}cursorV.png)`
            }
            else if (
                pos[1] >= (document.body.clientHeight/2)-(Math.abs(pos[0]-(document.body.clientWidth/2))/2) &&
                pos[1] <= (document.body.clientHeight/2)+(Math.abs(pos[0]-(document.body.clientWidth/2))/2)
            ){
                cursor.style.backgroundImage = `url(img/cursor/${cursorStyle}cursorH.png)`
            } else {
                cursor.style.backgroundImage = `url(img/cursor/${cursorStyle}cursor.png)`
            }

            // cursor pos control
            if (pos[0] < (document.body.clientWidth/2)-(Math.abs(pos[1]-(document.body.clientHeight/2))/2)){
                cursor.style.left = pos[0] + "px"
                cursorHealth.style.left = pos[0]-34 + "px"
                cursor.style.transform = "scaleX(1)"

                cursorTooltip.style.left = pos[0]+cursorStyle+(currentCursorIcon!=undefined?cursorIcons[currentCursorIcon]:0)-(currentCursorIcon!=undefined&&cursor.style.backgroundImage.endsWith("cursor.png\")")?Math.floor(cursorIcons[currentCursorIcon]/4.9)*2:1) + "px"

                if (currentCursorIcon != undefined){
                    cursorIcon.style.left = pos[0]+cursorStyle-(cursor.style.backgroundImage.endsWith("cursor.png\")")?Math.floor(cursorIcons[currentCursorIcon]/4.9)+(cursorStyle/8):1) + "px"
                }
            } else if (pos[0] <= (document.body.clientWidth/2)+(Math.abs(pos[1]-(document.body.clientHeight/2))/2)){
                cursor.style.left = pos[0]-(cursorStyle/2) + "px"
                cursorHealth.style.left = pos[0]-(cursorStyle/2)-8 + "px"
                cursor.style.transform = "scaleX(1)"
                cursorTooltip.style.left = pos[0]-(tooltipRect.width/2) + "px"

                if (currentCursorIcon != undefined){
                    cursorIcon.style.left = pos[0]-(cursorIcons[currentCursorIcon]/2) + "px"
                }
            } else {
                cursor.style.left = pos[0]-cursorStyle + "px"
                cursorHealth.style.left = pos[0]-cursorStyle+18 + "px"
                cursor.style.transform = "scaleX(-1)"
                cursorTooltip.style.left = pos[0]-cursorStyle-(currentCursorIcon!=undefined?cursorIcons[currentCursorIcon]:0)-tooltipRect.width+(currentCursorIcon!=undefined&&cursor.style.backgroundImage.endsWith("cursor.png\")")?Math.floor(cursorIcons[currentCursorIcon]/4.9)*2:1) + "px"

                if (currentCursorIcon != undefined){
                    cursorIcon.style.left = pos[0]-cursorStyle-(currentCursorIcon!=undefined?cursorIcons[currentCursorIcon]:0)+(cursor.style.backgroundImage.endsWith("cursor.png\")")?Math.floor(cursorIcons[currentCursorIcon]/4.9)+(cursorStyle/8):1) + "px"
                }
            }

            if (pos[1] < (document.body.clientHeight/2)-(Math.abs(pos[0]-(document.body.clientWidth/2))/2)){
                cursor.style.top = pos[1] + "px"
                cursorHealth.style.top = pos[1]-10 + "px"
                cursor.style.transform += " scaleY(1)"
                cursorTooltip.style.top = pos[1]+cursorStyle+(currentCursorIcon!=undefined?cursorIcons[currentCursorIcon]:0)-(currentCursorIcon!=undefined&&cursor.style.backgroundImage.endsWith("cursor.png\")")?Math.floor(cursorIcons[currentCursorIcon]/4.9)*2:1) + "px"

                if (currentCursorIcon != undefined){
                    cursorIcon.style.top = pos[1]+cursorStyle-(cursor.style.backgroundImage.endsWith("cursor.png\")")?Math.floor(cursorIcons[currentCursorIcon]/4.9)+(cursorStyle/8):1) + "px"
                }
            } else if (pos[1] <= (document.body.clientHeight/2)+(Math.abs(pos[0]-(document.body.clientWidth/2))/2)){
                cursor.style.top = pos[1]-(cursorStyle/2) + "px"
                cursorHealth.style.top = pos[1]-(cursorStyle/2)+4 + "px"
                cursor.style.transform += " scaleY(1)"
                cursorTooltip.style.top = pos[1]-(tooltipRect.height/2) + "px"

                if (currentCursorIcon != undefined){
                    cursorIcon.style.top = pos[1]-(cursorIcons[currentCursorIcon]/2) + "px"
                }
            } else {
                cursor.style.top = pos[1]-cursorStyle + "px"
                cursorHealth.style.top = pos[1]-cursorStyle+18 + "px"
                cursor.style.transform += " scaleY(-1)"
                cursorTooltip.style.top = pos[1]-cursorStyle-(currentCursorIcon!=undefined?cursorIcons[currentCursorIcon]:0)-tooltipRect.height+(currentCursorIcon!=undefined&&cursor.style.backgroundImage.endsWith("cursor.png\")")?Math.floor(cursorIcons[currentCursorIcon]/4.9)*2:1) + "px"

                if (currentCursorIcon != undefined){
                    cursorIcon.style.top = pos[1]-cursorStyle-(currentCursorIcon!=undefined?cursorIcons[currentCursorIcon]:0)+(cursor.style.backgroundImage.endsWith("cursor.png\")")?Math.floor(cursorIcons[currentCursorIcon]/4.9)+(cursorStyle/8):1) + "px"
                }
            }
        }

        // cloning trail (TOO LAGGY)
        
        // let cursorAfterimage = cursor.cloneNode()
        // let tooltipAfterimage = cursorTooltip.cloneNode()
        // let cAIID = Date.now()
        // cursorAfterimage.style.opacity = "25%"
        // tooltipAfterimage.style.opacity = "25%"
        // cursorAfterimage.style.filter = "blur(0px)"
        // tooltipAfterimage.style.filter = "blur(0px)"
        // cursorAfterimage.style.transition = "opacity 0.1s, filter 0.2s"
        // tooltipAfterimage.style.transition = "opacity 0.4s, filter 0.6s"
        // cursorAfterimage.className = "cursor cAI" + cAIID
        // tooltipAfterimage.className = "cursorTooltipGhost tAI" + cAIID
        // tooltipAfterimage.innerHTML = cursorTooltip.innerHTML
        // document.querySelector(".cursorAfterImageContainer").appendChild(cursorAfterimage)
        // document.querySelector(".cursorAfterImageContainer").appendChild(tooltipAfterimage)

        // setTimeout(()=>{
        //     document.querySelector(".cAI"+cAIID).style.opacity = "0%"
        //     document.querySelector(".tAI"+cAIID).style.opacity = "0%"
        //     document.querySelector(".cAI"+cAIID).style.filter = "blur(2px)"
        //     document.querySelector(".tAI"+cAIID).style.filter = "blur(2px)"
        // }, 10)
        
        // setTimeout(()=>{
        //     document.querySelector(".cAI"+cAIID).remove()
        //     document.querySelector(".tAI"+cAIID).remove()
        // }, 400)
    }
}

function tooltip(text="", font="default"){
    if (text == ""){
        cursorTooltip.innerHTML = ""
    } else if (typeof text == "string"){
        cursorTooltip.innerHTML = renderString(text, font)
    } else {
        cursorTooltip.innerHTML = renderStrings(text, font)
    }
}

function gamepadHandler(event, connected) {
    const gamepad = event.gamepad
    
    if (connected) {
        gamepads[gamepad.index] = gamepad
        tooltip([`Controller connected`])
    } else {
        delete gamepads[gamepad.index]
        tooltip([`Controller disconnected`])
    }
}

const touchHandler = (ev) => {
	ev.preventDefault() // Prevent text selection
}

function mobileStopTouch(){
    document.addEventListener('touchstart', touchHandler, {passive:false})
    document.addEventListener('touchmove', touchHandler, {passive:false})
    document.addEventListener('touchend', touchHandler, {passive:false})
    document.addEventListener('touchcancel', touchHandler, {passive:false})

    document.querySelector(".gameWindow").style.top = "calc(50vh - 384px)"
    document.querySelector(".shopDoorContainer").style.left = "320px"
    
    document.querySelector(".touchButtL").style.display = "block"
    document.querySelector(".touchButtR").style.display = "block"
    document.querySelector(".touchButtU").style.display = "block"
    document.querySelector(".touchButtD").style.display = "block"
    document.querySelector(".touchButtZ").style.display = "block"
    document.querySelector(".touchButtX").style.display = "block"
    
    document.querySelector(".touchButtZ").addEventListener('touchstart', function (e) {key.z = true})
    document.querySelector(".touchButtZ").addEventListener('touchend', function (e) {key.z = false; held.z = false})
    document.querySelector(".touchButtX").addEventListener('touchstart', function (e) {key.x = true})
    document.querySelector(".touchButtX").addEventListener('touchend', function (e) {key.x = false; held.x = false})
    document.querySelector(".touchButtL").addEventListener('touchstart', function (e) {key.ArrowLeft = true})
    document.querySelector(".touchButtL").addEventListener('touchend', function (e) {key.ArrowLeft = false; held.ArrowLeft = false})
    document.querySelector(".touchButtR").addEventListener('touchstart', function (e) {key.ArrowRight = true})
    document.querySelector(".touchButtR").addEventListener('touchend', function (e) {key.ArrowRight = false; held.ArrowRight = false})
    document.querySelector(".touchButtU").addEventListener('touchstart', function (e) {key.ArrowUp = true})
    document.querySelector(".touchButtU").addEventListener('touchend', function (e) {key.ArrowUp = false; held.ArrowUp = false})
    document.querySelector(".touchButtD").addEventListener('touchstart', function (e) {key.ArrowDown = true})
    document.querySelector(".touchButtD").addEventListener('touchend', function (e) {key.ArrowDown = false; held.ArrowDown = false})
}

let mobile = false;
(function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) mobile = true;})(navigator.userAgent||navigator.vendor||window.opera);

let gamepadHeld = []
window.addEventListener('keydown', function (e) {key[e.key] = true})
window.addEventListener('keyup',   function (e) {key[e.key] = false; held[e.key] = false})
window.addEventListener('mousedown', function (e) {mouse.click = e.buttons})
window.addEventListener('mouseup', function (e) {mouse.click = false})
// window.addEventListener("gamepadconnected", (e) => {gamepadHandler(e, true)}, false)
// window.addEventListener("gamepaddisconnected", (e) => {gamepadHandler(e, false)}, false)

// document.querySelector(".touchButtL").addEventListener('touchstart', function (e) {key.ArrowLeft = true})
// document.querySelector(".touchButtL").addEventListener('touchend', function (e) {key.ArrowLeft = false; held.ArrowLeft = false})
// document.querySelector(".touchButtR").addEventListener('touchstart', function (e) {key.ArrowRight = true})
// document.querySelector(".touchButtR").addEventListener('touchend', function (e) {key.ArrowRight = false; held.ArrowRight = false})
// document.querySelector(".touchButtU").addEventListener('touchstart', function (e) {key.ArrowUp = true})
// document.querySelector(".touchButtU").addEventListener('touchend', function (e) {key.ArrowUp = false; held.ArrowUp = false})
// document.querySelector(".touchButtD").addEventListener('touchstart', function (e) {key.ArrowDown = true})
// document.querySelector(".touchButtD").addEventListener('touchend', function (e) {key.ArrowDown = false; held.ArrowDown = false})

// if (mobile){
//     document.querySelector(".touchButtL").style.display = "block"
//     document.querySelector(".touchButtR").style.display = "block"
//     document.querySelector(".touchButtU").style.display = "block"
//     document.querySelector(".touchButtD").style.display = "block"
// }

// let gamepadTick = Date.now()
// setInterval(function(){
//     let d = (Date.now()-gamepadTick)/10
//     gamepadTick = Date.now()

//     // renderCursor(mouse.pos)
//     if (gamepads[0] != undefined ){
//         // Joysticks to Mouse
//         mouse.pos[0] += [gamepads[0].axes[0]*5*d, 0][(Math.abs(gamepads[0].axes[0]*5) < 0.5)+0]
//         mouse.pos[1] += [gamepads[0].axes[1]*5*d, 0][(Math.abs(gamepads[0].axes[1]*5) < 0.5)+0]
//         mouse.pos[0] += [gamepads[0].axes[2]*5*d, 0][(Math.abs(gamepads[0].axes[2]*5) < 0.5)+0]
//         mouse.pos[1] += [gamepads[0].axes[5]*5*d, 0][(Math.abs(gamepads[0].axes[5]*5) < 0.5)+0]

//         // D-Pad to Mouse
//         let dPadDir = Math.round(gamepads[0].axes[9]*10)
//         if (dPadDir ==   7 || dPadDir ==   4 || dPadDir ==  10){mouse.pos[0] -= 2*d}
//         if (dPadDir ==  -4 || dPadDir ==  -7 || dPadDir ==  -1){mouse.pos[0] += 2*d}
//         if (dPadDir == -10 || dPadDir ==  10 || dPadDir ==  -7){mouse.pos[1] -= 2*d}
//         if (dPadDir ==   1 || dPadDir ==   4 || dPadDir ==  -1){mouse.pos[1] += 2*d}

//         // Mouse simulation
//         mouse.over = document.elementFromPoint(mouse.pos[0], mouse.pos[1])
//         try {
//             if (mouse.lastOver.className != mouse.over.className){
//                 mouse.lastOver.onmouseleave()
//             }
//             mouse.over.onmouseenter()
//         } catch {}
//         mouse.lastOver = mouse.over

//         // Click simulation
//         for (let x = 0; x < gamepads[0].buttons.length; x++){
//             if (gamepadHeld[x] == undefined){
//                 gamepadHeld.push(false)
//             }

//             if (gamepads[0].buttons[x].pressed && gamepadEnabled){
//                 gamepadHeld[x] = true
//             }

//             if (!gamepads[0].buttons[x].pressed && gamepadHeld[x]){
//                 gamepadHeld[x] = false
//                 mouse.over.click()
//             }
//         }
//     }
// },10)