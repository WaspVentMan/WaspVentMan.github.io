let offline = true

// Set up the options for NGIO.
var options = {
    version: 1,
    preloadScoreBoards: true,
    preloadMedals: true,
    preloadSaveSlots: true
};

NGIO.init("62523:CO1J63DE", "J8avfhi/ElLJ2Mop0Xs90A==", options);

let ngLoop = setInterval(function(){
    // document.querySelector(".con").innerHTML = ["ONLINE", "OFFLINE"][offline+0]
    if (location.origin == "file://"){
        //document.querySelector(".ngHint").style.display = "none"
        //document.querySelector(".ngIcon").style.display = "none"
        clearInterval(ngLoop)
        return
    }
    NGIO.getConnectionStatus(function(status) {
        
        // You could hide any login/preload UI elements here (we'll show what we need later).

        // This is a generic check to see if we're waiting for something...
        if (NGIO.isWaitingStatus) {
            let genericWait = "WAITING FOR NEWGROUNDS"
            // document.querySelector(".NewgroundsIO").innerHTML = genericWait

            // We're either waiting for the server to respond, or the user to sign in on Newgrounds.
            // Show a "please wait" message and/or a spinner so the player knows something is happening
        }

        // check the actual connection status
        switch (status) {

            // we have version and license info
            case NGIO.STATUS_LOCAL_VERSION_CHECKED:

                if (NGIO.isDeprecated) {
                    // document.querySelector(".ver").innerHTML = "v" + options.version + " (outdated)"
                } else {
                    // document.querySelector(".ver").innerHTML = "v" + options.version
                }

                if (!NGIO.legalHost) {
                    document.body.innerHTML = "<h1>THIS GAME IS BEING HOSTED ILLEGALLY, GO TO <a href=\"https://waspventman.co.uk\">WASPVENTMAN.CO.UK</a> OR <a href=\"https://waspventman.newgrounds.com/\">WASPVENTMAN.NEWGROUNDS.COM</a></h1>"
                }

                break

            // user needs to log in
            case NGIO.STATUS_LOGIN_REQUIRED:
                //document.querySelector(".ngIcon").onclick = ()=>{NGIO.openLoginPage()}
                //document.querySelector(".ngIcon").style.backgroundImage = "url(img/icon/ready.png)"
                //document.querySelector(".ngHint").style.display = "block"
                // document.querySelector(".NewgroundsIO").innerHTML = "<p onclick=\"NGIO.openLoginPage()\" style=\"height: max-content\">PLEASE LOG INTO<br><img src='img/newgroundstitle.png' style='width: 256px'></p><div onclick=\"NGIO.skipLogin(); offline = true\"><p>No thanks</p><p>(No Medals or Leaderboards)</p></div>"

                // Show a "Log In" button that calls NGIO.openLoginPage();
                // Show a "No Thanks" button that calls NGIO.skipLogin();

                break

            // We are waiting for the user to log in (they should have a login page in a new browser tab)
            case NGIO.STATUS_WAITING_FOR_USER:
                //document.querySelector(".ngIcon").onclick = ()=>{NGIO.cancelLogin()}
                //document.querySelector(".ngIcon").style.backgroundImage = "url(img/icon/ready.png)"
                //document.querySelector(".ngHint").style.display = "none"
                // document.querySelector(".NewgroundsIO").innerHTML = "<p onclick=\"NGIO.cancelLogin(); offline = true\">CONNECTING TO<br><img src='img/newgroundstitle.png' style='width: 256px'><br>Click to cancel and play logged out</p>"

                // Show a "Cancel Login" button that calls NGIO.cancelLogin();
                
                break;

            // user needs to log in
            case NGIO.STATUS_READY:
                // document.querySelector(".NewgroundsIO").innerHTML = "Click To Start."

                // If NGIO.hasUser is false, the user opted not to sign in, so you may
                // need to do some special handling in your game.

                // for (let x = 0; x < 10; x++){
                //     let slot = NGIO.getSaveSlot(x+1)

                //     slot.getData(function(data){
                //         console.log(JSON.parse(data))
                //     })
                // }
                
                // document.querySelector(".ngHint").style.display = "none"

                if (NGIO.hasUser){
                    offline = false
                //     document.querySelector(".ngIcon").style.backgroundImage = "url(img/icon/online.png)"
                //     document.querySelector(".ngIcon").style.opacity = "0%"

                //     titleSplashes.push("Hi " + NGIO.user.name)
                }
                
                break
        }

    })
}, 1000)

function unlockMedal(medal, condition = true){
    if (!offline){
        if (!NGIO.getMedal(medal).unlocked && condition){
            NGIO.unlockMedal(medal, onMedalUnlocked)
        }
    }
}

function onMedalUnlocked(medal)
{
    console.log(`Granted medal: "${medal.name}"`)
    // document.querySelector(".achievement").innerHTML += `<div style="display: flex; background-color: black;" onclick="this.remove()"><div style="text-align: right; margin-right: 8px; margin-left: auto;"><p style="text-align: right; text-overflow: ellipsis; overflow: hidden;">${medal.name}</p><p style="text-align: right; text-overflow: ellipsis; overflow: hidden;">${medal.description}</p><p style="text-align: right; text-overflow: ellipsis; overflow: hidden;">+${medal.value} Points</p></div><img style="height: 50px" src="https:${medal.icon}.png"></div>`
    /**
     * Show a medal popup.  You can get medal information like so:
     *   medal.id
     *   medal.name
     *   medal.description
     *   medal.value
     *   medal.icon  (note, these are usually .webp files, and may not work in all frameworks)
     */
}

//NGIO.getScores(id, options, function(scores, board, options){})