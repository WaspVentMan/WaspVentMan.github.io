let spashes = [
    "The website I update once every 4 years!",
    "Arrow keys, Z and X to control the funny little guy below this text!",
    "The home to games of questionable quality!",
    "The home to a game about climbing based off a game about climbing!",
    "The home to a game about a maze with a funny ending!",
    "The home to a confusing game about getting to 100!",
    "The home to a game about pressing a button a few hundred times!",
    "The home to a fishing game that wasn't very good and will never be re-released on it's own because of how not good it was!",
    "The home to a game that was very good but got so spaghetti inside that I abandoned it!",
    "The home to a digital graveyard!",
    "The home to a gambling game!",
    "The home to a sliding game!",
    "The home to a fishing game with a funny name!"
]

let posts = [
    {
        "body": `<br>${renderString("WASPVENTMAN.CO.UK", "default2x")}
            <h3 class="spashText"></h3>
            <div style="display: flex; width: max-content; margin: auto;">
                <a href="games/">${renderString("Games", "default")}</a>
                ${renderString(" - ")}
                <a href="art/">${renderString("Art", "default")}</a>
            </div>`,
        "links": [],
        "image": ""
    },
    {
        "body": `
        <h3>${renderString("Holy shit, it finally happened", "default2x")}</h3>
        ${wrapRenderString("After two and a half years and 15 games, I finally have a frontpaged game!", 96)}<br>
        <div style="margin: auto; width: max-content;"><img src="img/blog/frontPage/frontPage.png"></div><br>
        ${wrapRenderString("Yippee :D", 96)}<br>
        ${wrapRenderString("Now I just need to become self centred and act like I'm above everyone else!", 96)}<br>
        ${wrapRenderString("Jokes aside, thank you to everyone who's played my games over the years, given feedback and helped me improve, it means the world to me <3", 96)}<br>`,
        "links": [],
        "image": ""
    },
    {
        "body": "",
        "links": [
            "https://github.com/WaspVentMan/master-baiter",
            "https://www.newgrounds.com/portal/view/1065259"
        ],
        "image": "img/promo/smackmymeataround.png"
    },
    {
        "body": `
        <h3>${renderString("Blog Update Thing 01/12/2026", "default2x")}</h3>
        ${wrapRenderString("I will be honest, I forgot I had this.", 96)}<br>
        ${wrapRenderString("Progress on slidegame has been going well, but I needed a break, so I made Smack My Meat Around.", 96)}<br>
        ${wrapRenderString("Maybe I should make smaller games more often, maybe it'll help reduce burnout a bit.", 96)}<br>
        ${wrapRenderString("I can't let myself burn out again, I don't want to hit 2k hours in Factorio.", 96)}<br>`,
        "links": [],
        "image": ""
    },
    {
        "body": `<br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br>
        ${renderString("Demo Now Updated to v0.6.1!", "default2x")}<br>
        ${renderString("Replay Autosaving!", "default")}
        ${renderString("Music and Sounds!", "default")}
        ${renderString("Level Previews!", "default")}
        ${renderString("New main menu!", "default")}
        ${renderString("Settings!", "default")}
        ${renderString("Stats!", "default")}<br>
        ${renderString("+ Editor Rework!", "default")}`,
        "links": [
            "https://www.newgrounds.com/portal/view/1041619",
            "https://waspventman.itch.io/slidegame-demo",
            "https://store.steampowered.com/app/4711930/Slidegame"
        ],
        "image": "img/promo/slidegame.png"
    },
    {
        "body": `
        <h3>${renderString("Blog Update Thing 27/08/2026", "default2x")}</h3>
        ${wrapRenderString("I decided to add more to my site, it's not at all useful, but it looks cool.", 96)}<br>
        ${wrapRenderString("You can now play in the title bar bit with stripped down versions of:", 96)}<br>
        ${wrapRenderString("The Victim from Button (They can jump)", 96)}<br>
        <div style="margin: auto; width: max-content;"><img src="img/players/button/sheet1.png"></div><br>
        ${wrapRenderString("Finch R. Mann from Master Baiter (They can run)", 96)}<br>
        <div style="margin: auto; width: max-content;"><img src="img/players/masterBaiter/idle.png"></div><br>
        ${wrapRenderString("Peak Man from Peaks '87 (He can jump)", 96)}<br>
        <div style="margin: auto; width: max-content;"><img src="img/players/peaks87/peakMan.png"></div><br>
        ${wrapRenderString("All of them have been modified to have the same controls:", 96)}<br>
        ${wrapRenderString("Left and Right arrow keys to move, Z to use their action and X to swap between characters.", 96)}<br>
        ${wrapRenderString("(Wow. condensing everything down into just movement, an action and swapping? What is this, Balan Wonderworld?)", 114, "smaller")}<br>`,
        "links": [],
        "image": ""
    },
    {
        "body": `
        <h3>${renderString("Blog Update Thing 24/08/2026", "default2x")}</h3>
        ${wrapRenderString("I partially rewrote my website.", 96)}<br>
        ${wrapRenderString("Long story short, I can now just add a little post thing to the data to easily add a new segment to this site.", 96)}<br>
        <img src="img/blog/1/source.PNG"><br><br>
        ${wrapRenderString("Maybe I'll randomly log my thoughts here from time to time, who knows?", 96)}<br>
        ${wrapRenderString("I don't really like social media, so maybe just keeping to myself here will be nice.", 96)}<br>
        ${wrapRenderString("I also ported MASTER BAITER to itch and here, so there are more places to play it.", 96)}`,
        "links": [],
        "image": ""
    },
    {
        "body": "",
        "links": [
            "https://github.com/WaspVentMan/master-baiter",
            "https://www.newgrounds.com/portal/view/1045106",
            "https://waspventman.itch.io/masterbaiter",
            "https://waspventman.co.uk/games/masterBaiter/"
        ],
        "image": "img/promo/masterBaiter.png"
    },
    {
        "body": "",
        "links": [
            "https://www.newgrounds.com/portal/view/1041619"
        ],
        "image": "img/promo/slidegame.png"
    },
    {
        "body": "",
        "links": [
            "https://github.com/WaspVentMan/The-Abandonware-Collection",
            "https://www.newgrounds.com/portal/view/990295",
            "https://waspventman.itch.io/the-abandonware-collection"
        ],
        "image": "img/promo/abandonware/logo.png"
    },
    {
        "body": "",
        "links": [
            "https://github.com/WaspVentMan/obfuscation-100",
            "https://www.newgrounds.com/portal/view/942654",
            "https://waspventman.itch.io/obfuscation-100",
            "https://waspventman.co.uk/games/obfuscation-100+/"
        ],
        "image": "img/promo/o100/o100.png"
    },
    {
        "body": "",
        "links": [
            "https://github.com/WaspVentMan/understand-the-maze",
            "https://www.newgrounds.com/portal/view/984760",
            "https://waspventman.itch.io/understand-the-maze"
        ],
        "image": "img/promo/maze/logoWide.png"
    },
    {
        "body": "",
        "links": [
            "https://github.com/WaspVentMan/Peaks-87",
            "https://www.newgrounds.com/portal/view/963644",
            "https://waspventman.itch.io/peaks-87"
        ],
        "image": "img/promo/peaks87/logo.png"
    },
    {
        "body": "",
        "links": [
            "https://github.com/WaspVentMan/World-Dom-bee-nation",
            "https://www.newgrounds.com/portal/view/968838"
        ],
        "image": "img/promo/worldD-B-N/logo.png"
    },
    {
        "body": "",
        "links": [
            "https://github.com/WaspVentMan/button",
            "https://www.newgrounds.com/portal/view/966787",
            "https://waspventman.itch.io/button"
        ],
        "image": "img/promo/button/logo.png"
    },
    {
        "body": `${renderStrings(["","Links to other places I might be!",""], "default2x")}`,
        "links": [
            "https://bsky.app/profile/waspventman.co.uk",
            "https://discord.gg/8gzjP5bZ9R",
            "https://github.com/WaspVentMan",
            "https://waspventman.newgrounds.com",
            "https://waspventman.itch.io/"
        ],
        "image": ""
    }
]

function renderPosts(){
    for (let x = 0; x < posts.length; x++){
        let post = document.createElement("div")
        post.className = "post_base"

        if (posts[x].image == ""){
            post.style.backgroundColor = (x%2==0?"#cdd3d8":"#83888d")

            post.innerHTML += `<div>${posts[x].body}</div>`
        } else {
            post.style.backgroundImage = `url(${posts[x].image})`

            post.innerHTML += `<div style="height: 500px;">${posts[x].body}</div>`
        }

        let links = ""
        for (let y = 0; y < posts[x].links.length; y++){
            let vendor = "misc"

            if (posts[x].links[y].startsWith("https://waspventman.co.uk/")){
                vendor = "WVM"
            } else if (posts[x].links[y].startsWith("https://github.com/")){
                vendor = "GH"
            } else if (posts[x].links[y].startsWith("https://www.newgrounds.com/")){
                vendor = "NG"
            } else if (posts[x].links[y].startsWith("https://waspventman.newgrounds.com")){
                vendor = "NG"
            } else if (posts[x].links[y].startsWith("https://waspventman.itch.io/")){
                vendor = "ITCH"
            } else if (posts[x].links[y].startsWith("https://store.steampowered.com/")){
                vendor = "ST"
            } else if (posts[x].links[y].startsWith("https://bsky.app/")){
                vendor = "BSKY"
            } else if (posts[x].links[y].startsWith("https://discord.gg/")){
                vendor = "DC"
            }

            links += `<a class="img_link_button" href="${posts[x].links[y]}" style="background-image: url(img/${vendor}_logo.png)"></a>`
        }

        post.innerHTML += `<div style="display: flex; margin: auto; width: max-content;">${links}</div><br>`
        document.querySelector(".posts").appendChild(post)
    }
}

renderPosts()

document.querySelector(".spashText").innerHTML = wrapRenderString(spashes[Math.floor(Math.random()*spashes.length)], 96)