let charIndex = {
    "default": ` 0123456789abcdefghijklmnopqrstuvwxyz.,!?'-+$"~&/#%():[]|{}<>`,
    "ascii": [
        "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "",
        "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "",
        " ", "!", "\"", "#", "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/",
        "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ":", ";", "<", "=", ">", "?",
        "@", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O",
        "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "[", "\\", "]", "^", "_",
        "`", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o",
        "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "{", "|", "}", "~", "",
        "€", "", "‚", "ƒ", "„", "…", "†", "‡", "ˆ", "‰", "Š", "‹", "Œ", "", "Ž", "",
        "", "‘", "’", "“", "”", "•", "–", "—", "˜", "™", "š", "›", "œ", "", "ž", "Ÿ",
        "", "¡", "¢", "£", "¤", "¥", "¦", "§", "¨", "©", "ª", "«", "¬", "", "®", "¯",
        "°", "±", "²", "³", "´", "µ", "¶", "·", "¸", "¹", "º", "»", "¼", "½", "¾", "¿",
        "À", "Á", "Â", "Ã", "Ä", "Å", "Æ", "Ç", "È", "É", "Ê", "Ë", "Ì", "Í", "Î", "Ï",
        "Ð", "Ñ", "Ò", "Ó", "Ô", "Õ", "Ö", "×", "Ø", "Ù", "Ú", "Û", "Ü", "Ý", "Þ", "ß",
        "à", "á", "â", "ã", "ä", "å", "æ", "ç", "è", "é", "ê", "ë", "ì", "í", "î", "ï",
        "ð", "ñ", "ò", "ó", "ô", "õ", "ö", "÷", "ø", "ù", "ú", "û", "ü", "ý", "þ", "ÿ",
    ]
}

let fonts = {
    "default": [8, 16, 0, "ascii"],
    "default2x": [16, 32, 0, "ascii"],
    "newgrounds": [8, 16, 0, "ascii"],
    "newgrounds2x": [16, 32, 0, "ascii"],
    "steam": [8, 16, 0, "ascii"],
    "steam2x": [16, 32, 0, "ascii"],
    "silver": [16, 32, 0, "ascii"],
    "gold": [16, 32, 0, "ascii"],
    "obsidian": [16, 32, 0, "ascii"],
    "sapphire": [16, 32, 0, "ascii"],
    "indent": [16, 32, 0, "ascii"],
    "segmentDetail": [16, 32, 0],
    
    "despair": [32, 64, 0, "ascii"],
    "despairTop": [64, 64, 0, "ascii"],
    "despairBottom": [64, 64, 0, "ascii"],

    "small": [8, 8, 0],
    "smaller": [7, 8, 0],
    "title": [32, 64, 0],
    "segment": [8, 16, 0],
    "eldritch": [8, 16, 0],
    "terminal": [8, 16, 0, "ascii"],
    "poshCunt": [8, 18, 0],
}

let textEffects = [
    "wobble",
    "lightwobble",
    "vlightwobble",
    "hardwobble",
    "shake",
    "slowshake",
    "spin",
    "mazeFear",
    "jiggle"
]

/**
 * Renders a character into a HTML String.
 * 
 * @param {string} char 
 * @returns {string} HTML UFO 50 Text, apply to an element's `.innerHTML`
 */
function renderChar(char, font="default", effect="none"){
    if (Math.random() < 0.001 && font == "segment"){font = "segmentDist1"}
    if (Math.random() < 0.0001 && font == "segment" && char != " "){if (Math.random() < 0.5){char = String(Math.round(Math.random()*9))} else {char = charIndex[Math.floor(Math.random()*charIndex.length)]}}

    if (effect == "none"){effect = "char"}
    let letter = [false, 0]
    let index = ["default", fonts[font][3]][(fonts[font][3]!=undefined)+0]
    if (index == "default"){
        char = char.toLowerCase()
    }
    for (let x = 0; x < charIndex[index].length; x++){if (char == charIndex[index][x]){letter = [true, x]; break}}
    if (letter[0]){
        if (index == "default"){
            return `<div class="${effect}" style="width: ${fonts[font][0]}px; height: ${fonts[font][1]}px; background-image: url(img/font/${font}.png); pointer-events: none; background-position: ${(letter[1]+1)*fonts[font][0]}px 0px; margin-left: ${[0, fonts[font][2]][fonts[font][2] != undefined]}px"></div>`
        } else if (index == "ascii"){
            return `<div class="${effect}" style="width: ${fonts[font][0]}px; height: ${fonts[font][1]}px; background-image: url(img/font/${font}.png); pointer-events: none; background-position: ${((letter[1]+1)%16)*fonts[font][0]}px -${Math.floor((letter[1])/16)*fonts[font][1]}px; margin-left: ${[0, fonts[font][2]][fonts[font][2] != undefined]}px"></div>`
        }
    }
    return `<div class="char" style="width: ${fonts[font][0]}px; height: ${fonts[font][1]}px; background-image: url(img/font/${font}.png); pointer-events: none; background-position: ${Math.round(Math.random()*1e7)}px 0px;"></div>`
}

/**
 * Renders a string into a HTML String.
 * 
 * @param {string} string 
 * @returns {string} HTML UFO 50 Text, apply to an element's `.innerHTML`
 */
function renderString(string, font="default", allign="centre", effect="none"){
    let newString = `<div style="width: max-content; margin: auto; height: ${fonts[font][1]}px; display: flex; text-align: center; pointer-events: none;">`

    if (allign == "left"){
        newString = newString.replaceAll("margin: auto;", "margin: auto; margin-left: 0px;")
    }
    if (allign == "right"){
        newString = newString.replaceAll("margin: auto;", "margin: auto; margin-right: 0px;")
    }

    for (let x = 0; x < string.length; x++){
        newString += renderChar(string[x], font, effect)
    }

    newString += `</div>`

    return newString
}

/**
 * Renders a list of strings as a HTML String.
 * 
 * @param {[string, string]} strings 
 * @returns {string} HTML String, apply to an element's `.innerHTML`
 */
function renderStrings(strings, font="default", allign="centre", effect="none"){
    let newString = ``

    for (let x = 0; x < strings.length; x++){
        newString += renderString(strings[x], font, allign, effect)
    }

    return newString
}

/**
 * Spits out `count` of commas.
 * @param {int} count
 * @returns {string} `count` number of commas
 */
function renderDots(count, char="."){
    let dots = ""
    for (let z = 0; z < count; z++){
        dots += char
    }
    return dots
}

/**
 * Renders a time Integer as a String.
 * @param {int} time Time Integer in ms
 * @returns {string} Time Integer as String
 */
function renderTime(time) {
    var ms = String(time % 1000)
    time = (time - ms) / 1000
    var secs = String(time % 60)
    time = (time - secs) / 60
    var mins = String(time % 60)
    var hrs = String((time - mins) / 60)

    while (ms.length < 3){
        ms = "0" + ms
    }

    while (secs.length < 2){
        secs = "0" + secs
    }

    while (mins.length < 2){
        mins = "0" + mins
    }
  
    return hrs + ':' + mins + ':' + secs + '.' + Math.round(ms)
}

/**
 * Render a String to a HTML Element
 * @param {HTMLElement} destination Either a HTML Object i.e: `document.querySelector(".className")` or a String key to an element i.e: `".className"`
 * @param {[string]} text Either a singular String i.e: `"Hello World!"` or an Array of Strings for multi line i.e: `["Hello", "World"]`
 * @param {string} font A String of any defined Font i.e: `"Default"` or `"Default2x"`
 * @param {string} allign A String of either `"centre"`, `"left"` or `"right"`
 * @param {string} effect A String of any defined Effect i.e: `"wobble"`, `"shake"`, `"spin"`
 */
function renderStringTo(destination, text, font="default", allign="centre", effect="none"){
    if (typeof destination == "string"){
        destination = document.querySelector(destination)
    }

    if (typeof text == "string"){
        destination.innerHTML += renderString(text, font, allign, effect)
    } else {
        destination.innerHTML += renderStrings(text, font, allign, effect)
    }
}

function getDate(time, include=["date", "h", "m", "s"]){
    time = new Date(time)

    let formattedTime = ""

    if (include.includes("date")){
        formattedTime += integerLength(time.getDate(), 2) + "/" + integerLength(time.getMonth()+1, 2) + "/" + String(time.getFullYear()).slice(2)
    }

    if (include.includes("h")){
        if (formattedTime.length != 0){formattedTime += " "}
        formattedTime += integerLength(time.getHours(), 2)
    }

    if (include.includes("m")){
        if (formattedTime.length != 0){
            if (!isNaN(parseInt(formattedTime[formattedTime.length-1]))){
                formattedTime += ":"
            } else {
                formattedTime += " "
            }
        }
        formattedTime += integerLength(time.getMinutes(), 2)
    }

    if (include.includes("s")){
        if (formattedTime.length != 0){
            if (!isNaN(parseInt(formattedTime[formattedTime.length-1]))){
                formattedTime += ":"
            } else {
                formattedTime += " "
            }
        }
        formattedTime += integerLength(time.getSeconds(), 2)
    }

    if (include.includes("ms")){
        if (formattedTime.length != 0){
            if (!isNaN(parseInt(formattedTime[formattedTime.length-1]))){
                formattedTime += "."
            } else {
                formattedTime += " "
            }
        }
        formattedTime += integerLength(time.getMilliseconds(), 3)
    }

    return formattedTime
}

function textWidth(text, width){
    let command = ""
    let formattedCommand = []
    for (let x = 0; x < text.length; x++){
        if (text[x] == "\n"){
            formattedCommand.push(command)
            command = ""
            continue
        }
        command += text[x]
        if (command.length >= width){
            formattedCommand.push(command)
            command = ""
        }
    }

    formattedCommand.push(command)
    return formattedCommand
}

function textWrap(text, width, length = Infinity){
    text = text.replaceAll("\r\n", " \n ").split(" ")
    let newLine = ""
    let output = []

    for (let x = 0; x < text.length; x++){
        if (output.length == length || text[x] == ""){
            output[output.length-1] += "..."
            break
        } else if (text[x] == "\n"){
            output.push(newLine)
            newLine = ""
        } else if (newLine.length == 0){
            newLine = text[x]
        } else if (`${newLine} ${text[x]}`.length < width){
            newLine += " " + text[x]
        } else {
            output.push(newLine)
            newLine = text[x]
        }
    }

    if (newLine.length != 0 && output.length < length){
        output.push(newLine)
    }

    if (isFinite(length)){
        while (output.length <= length){
            output.push("")
        }
    }

    return output
}

function wrapRenderString(text, width, font="default", allign="centre", effect="none"){
    return renderStrings(textWrap(text, width), font, allign, effect)
}

function formatDecimal(number, dp){
    if (dp == 0){return Math.round(number)}

    number = Math.round(number*(10**dp))/(10**dp)

    if (String(number).split(".").length == 1){
        return (number + "." + renderDots(dp, "0"))
    }

    while (String(number).split(".")[1].length < dp){
        number += "0"
    }

    return String(number)
}

function integerLength(number, length){
    while (String(number).length < length){
        number = "0" + number
    }

    return number
}

function camelCase(text){
    if (text.length == 0){return ""}
    return text[0].toUpperCase() + text.slice(1).toLowerCase()
}

function renderTextEffects(){
    let effect = document.querySelectorAll(".wobble")
    for (let x = 0; x < effect.length; x++){
        effect[x].style.marginTop = Math.sin((Date.now()/500)+(x/2))*4 + "px"
    }

    effect = document.querySelectorAll(".lightwobble")
    for (let x = 0; x < effect.length; x++){
        effect[x].style.marginTop = Math.sin((Date.now()/500)+(x/2))*2 + "px"
    }

    effect = document.querySelectorAll(".vlightwobble")
    for (let x = 0; x < effect.length; x++){
        effect[x].style.marginTop = Math.sin((Date.now()/750)+(x/2))*1 + "px"
    }

    effect = document.querySelectorAll(".hardwobble")
    for (let x = 0; x < effect.length; x++){
        effect[x].style.marginTop = Math.sin((Date.now()/100)+(x/2))*2 + "px"
    }

    effect = document.querySelectorAll(".shake")
    for (let x = 0; x < effect.length; x++){
        effect[x].style.marginLeft = "-" + (Math.sin((Date.now()/500)+(x/2))*2) + "px"
        effect[x].style.marginRight = (Math.sin((Date.now()/500)+(x/2))*2) + "px"
    }

    effect = document.querySelectorAll(".gigashake")
    for (let x = 0; x < effect.length; x++){
        effect[x].style.marginLeft = "-" + (Math.sin((Date.now()/500)+x/10)*20) + "px"
        effect[x].style.marginRight = (Math.sin((Date.now()/500)+x/10)*20) + "px"
    }

    effect = document.querySelectorAll(".slowshake")
    for (let x = 0; x < effect.length; x++){
        effect[x].style.marginLeft = "-" + (Math.sin((Date.now()/1000)+(x/6))*2) + "px"
        effect[x].style.marginRight = (Math.sin((Date.now()/1000)+(x/6))*2) + "px"
    }

    effect = document.querySelectorAll(".spin")
    for (let x = 0; x < effect.length; x++){
        effect[x].style.marginTop = Math.cos((Date.now()/500)+(x/2))*4 + "px"
        effect[x].style.marginLeft = "-" + (Math.sin((Date.now()/500)+(x/2))*4) + "px"
        effect[x].style.marginRight = (Math.sin((Date.now()/500)+(x/2))*2) + "px"
    }

    effect = document.querySelectorAll(".mazeFear")
    for (let x = 0; x < effect.length; x++){
        let move = [Math.random()*(Math.round(Math.random())?-1:1)-0.5, Math.random()*(Math.round(Math.random())?-1:1)-0.5]
        effect[x].style.marginLeft  = "-" + move[0] + "px"
        effect[x].style.marginRight = move[0] + "px"
        effect[x].style.marginTop   = move[1] + "px"
    }

    effect = document.querySelectorAll(".jiggle")
    for (let x = 0; x < effect.length; x++){
        effect[x].style.marginTop = Math.sin((Date.now()/500)+x)*2 + "px"
        effect[x].style.marginLeft = "-" + (Math.sin((Date.now()/500)+x)*2) + "px"
        effect[x].style.marginRight = (Math.sin((Date.now()/500)+x)*2) + "px"
    }
}