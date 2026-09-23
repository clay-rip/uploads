// check if autoplay is allowed
let testAudio = new Audio("audio/achievement.mp3");
testAudio
	.play()
	.then(() => {
		// autoplay is allowed, destroy the test audio element
		testAudio.muted = true;
		testAudio.src = "";
		// init the game
		$User.Client.PC && $User.HTTP
			? ((oS.AutoSun = Math.floor(getCookie("JSPVZAutoSun"))) && ($("cAutoSun").checked = true),
				(oS.Silence = Math.floor(getCookie("JSPVZSilence"))) && ($("cSilence").checked = true))
			: ((oS.AutoSun = 1), ($("cAutoSun").checked = true), (oS.Silence = 0), ($("cSilence").checked = false));
		InitGame();
	})
	.catch(() => {
		// autoplay is not allowed, add the button to enable audio
		const cover = document.createElement("div");
		cover.style.width = "100%";
		cover.style.height = "100%";
		cover.style.backgroundColor = "#00000090";
		document.querySelector("#dAll").appendChild(cover);
		const btnEnableAudio = document.createElement("div");
		btnEnableAudio.classList.add("BigLevel", "button");
		btnEnableAudio.style.width = "170px";
		btnEnableAudio.style.position = "absolute";
		btnEnableAudio.style.textAlign = "center";
		btnEnableAudio.style.left = "50%";
		btnEnableAudio.style.top = "50%";
		btnEnableAudio.style.transform = "scale(2) translate(-25%, -25%)";
		btnEnableAudio.style.margin = "0";
		btnEnableAudio.style.cursor = "url(images/interface/Pointer.cur), pointer";
		btnEnableAudio.innerText = "PLAY!";
		btnEnableAudio.onclick = () => {
			// remove the cover
			cover.remove();
			// init the game
			$User.Client.PC && $User.HTTP
				? ((oS.AutoSun = Math.floor(getCookie("JSPVZAutoSun"))) && ($("cAutoSun").checked = true),
					(oS.Silence = Math.floor(getCookie("JSPVZSilence"))) && ($("cSilence").checked = true))
				: ((oS.AutoSun = 1), ($("cAutoSun").checked = true), (oS.Silence = 0), ($("cSilence").checked = false));
			InitGame();

			// remove the button
			btnEnableAudio.remove();
		};
		document.querySelector("#dAll").appendChild(btnEnableAudio);
	});
const style = document.createElement("style");
style.textContent = `
  #stolen-warning {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, .95);
    z-index: 999999;
    display: none;
    justify-content: center;
    align-items: center;
  }
  .stolen-warning-content {
    background: #fff;
    padding: 2em;
    border-radius: 20px;
    text-align: center;
    max-width: 80%;
    border: 8px solid #ff9800;
    box-shadow: 0 0 50px rgba(255, 152, 0, .3);
  }
  .stolen-warning-content h2 {
    color: #ff9800;
    margin-top: 0;
    font-size: 2.5em;
    margin-bottom: .5em;
    font-family: houseofterrormedium!important;
    text-shadow: 0 3px 0 #000, 1px 3px 0 #000, 2px 3px 0 #000, 3px 3px 0 #000, 3px 2px 0 #000, 3px 1px 0 #000, 3px 0 0 #000, 3px -1px 0 #000, 3px -2px 0 #000, 3px -3px 0 #000, 2px -1px 0 #000, 2px -2px 0 #000, 2px -3px 0 #000, 1px -1px 0 #000, 1px -2px 0 #000, 1px -3px 0 #000, 0 -1px 0 #000, 0 -2px 0 #000, 0 -3px 0 #000, -1px -1px 0 #000, -1px -2px 0 #000, -1px -3px 0 #000, -2px -1px 0 #000, -2px -2px 0 #000, -2px -3px 0 #000, -3px -1px 0 #000, -3px -2px 0 #000, -3px -2px 0 #000, -3px 0 0 #000, -3px 1px 0 #000, -3px 2px 0 #000, -3px 3px 0 #000, 2px 5px 0 #000, 3px 5px 0 #000, 4px 5px 0 #000, 5px 5px 0 #000, 5px 4px 0 #000, 5px 3px 0 #000, 5px 2px 0 #000, 5px 1px 0 #000, 5px 0 0 #000, 5px -1px 0 #000, 4px 1px 0 #000, 4px 0 0 #000, 4px -1px 0 #000, 3px 1px 0 #000, 3px 0 0 #000, 3px -1px 0 #000, 2px 1px 0 #000, 2px 0 0 #000, 2px -1px 0 #000, 1px 1px 0 #000, 1px 0 0 #000, 1px -1px 0 #000, 0 1px 0 #000, 0 0 0 #000, 0 -1px 0 #000, -1px 1px 0 #000, -1px 0 0 #000, -1px -1px 0 #000, -1px 2px 0 #000, -1px 3px 0 #000, -1px 4px 0 #000, -1px 5px 0 #000;
  }
  .stolen-warning-content a {
    display: inline-block;
    color: #06c;
    font-size: 1.4em;
    margin: 1em 0;
    text-decoration: none;
    font-family: continuumbold!important;
  }
  .stolen-warning-content a:hover {
    text-decoration: underline;
    color: #1378dd;
  }
  .stolen-warning-content .big-button {
    font-family: dwarventodcraft!important;
    color: #e6edc8;
    padding: 15px 30px;
    border-radius: 10px;
    text-decoration: none;
    margin: 20px 0;
    display: block;
    transition: transform .2s;
    box-shadow: inset -1px -1px 2px 0 rgba(0,0,0,.2), inset 1px 1px 2px 0 #6be56f;
    background: linear-gradient(90deg, #4caf50, #409d44);
  }
  .stolen-warning-content .big-button:hover {
    color: #f2febe;
    transform: scale(1.05);
    background: linear-gradient(90deg, #57c05b, #51b256);
    text-decoration: none;
  }
  .stolen-warning-content .small-button {
    background: #666;
    color: #fff;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: url(images/interface/Pointer.cur), pointer;
    margin-top: 10px;
    font-size: .9em;
    opacity: .7;
    box-shadow: inset -1px -1px 2px 0 rgba(0,0,0,.2), inset 1px 1px 2px 0 #a8a8a8;
    background: linear-gradient(90deg, #666, #504f4f);
  }
  .stolen-warning-content .small-button:hover {
    opacity: 1;
  }
  .stolen-warning-content .note-box {
    background: #f5f5f5;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 10px;
    margin: 15px 0;
  }

  .site-notice-banner {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    z-index: 9999;
    color: #fff;
    opacity: 0.6;
    font-size: 0.85em;
    text-align: center;
    padding: 6px 0;
    box-sizing: border-box;
    transition: opacity 0.2s ease;
  }
  .site-notice-banner:hover {
    opacity: 0.95;
  }
  .site-notice-banner a {
    color: #6be56f;
    text-decoration: underline;
  }
  .site-notice-banner .close-notice {
    cursor: pointer;
    margin-left: 12px;
    font-weight: bold;
    color: #ff9800;
  }
			`;
document.head.appendChild(style);

const modalHTML = `
			<div id='stolen-warning' style='display:none;'>
  <div class='stolen-warning-content'>
    <h2>â  Different Website Warning â </h2>
    <p style='font-size:1.2em'>You're playing this game on a different website!</p>
    <p style='font-size:1.2em'>The official website is:</p>
    <a href='https://pvzm.net'>PVZM.net</a>
    <div class='note-box'>
      <p style='font-size:1em;color:#666'>Note: If someone linked you here, this warning might appear by mistake. That's normal! But if you found this through a different website, they might have copied the game without permission.</p>
    </div>
    <p style='font-size:1.2em'>To be safe, you can:</p>
    <a href='https://pvzm.net' target='_top' class='big-button' onclick='window.top.location.href="https://pvzm.net"; return false;'>Play on the Official Website!</a>
    <button class='small-button' onclick='document.getElementById("stolen-warning").style.display="none"'>Continue Here</button>
  </div>
			</div>`;

const dBody = document.getElementById("dBody");
dBody.insertAdjacentHTML("beforeend", modalHTML);

const allowedDomains = [
	"pvzm.net",
	"backend.pvzm.net",
	"docs.pvzm.net",
	"staging.pvzm.net",
	"pvzm.loxodrome.app",
	"main-pvzm.loxodrome.app",
	"staging-pvzm.loxodrome.app",
	"imitater-pvzm.loxodrome.app",
	"pvzm.codeberg.page",
	"pvzm.tngl.io",
	"pvz-m.tngl.io",
	"game-74x.pages.dev",
	"pvzm.pages.loxodrome.app",
	"discordsays.com",
	"localhost",
];

const currentOrigin = window.location.origin;
const isMainSite = currentOrigin.includes("pvzm.net");
const isAllowed = allowedDomains.some((domain) => currentOrigin.includes(domain));

if (!isAllowed) {
	document.getElementById("stolen-warning").style.display = "flex";
}

if (!isMainSite) {
	window.abxz = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 150, "WallNutBowling1"];
	Object.defineProperty(window, "LoadLvl", {
		configurable: true,
		set(fn) {
			const old = window.LoadLvl;
			delete window.LoadLvl;
			window.LoadLvl = (a, b) => {
				// check if `a` is in the allowed list
				if (!abxz.includes(a)) {
					// load previous level
					old(window.p, b);
					// remove the "have you saved" warning
					window.removeEventListener("beforeunload", warn);
					// try to redirect the top window to the main site
					window.top.location.href = "https://pvzm.net?ll=" + window.p;
					setTimeout(() => {
						const gotofull = confirm("You can't play this on the demo site. Would you like to play the full version?");
						if (gotofull) {
							window.open("https://pvzm.net?ll=" + window.p, "_blank");
						}
					}, 500);
				}
				window.p = a;
				old(a, b);
			};
		},
	});
	let noticeText = "";

	if (isAllowed) {
		noticeText = "This is not the main site, visit <a href='https://pvzm.net' target='_top'>pvzm.net</a> for that!";
	} else {
		noticeText = "This is an unofficial site, visit <a href='https://pvzm.net' target='_top'>pvzm.net</a> for a better ad-free experience!";
	}

	const noticeDiv = document.createElement("div");
	noticeDiv.id = "bottom-site-notice";
	noticeDiv.className = "site-notice-banner";
	noticeDiv.innerHTML = `${noticeText} <span class='close-notice' onclick='this.parentElement.remove()'>[â]</span>`;

	document.body.appendChild(noticeDiv);
}
