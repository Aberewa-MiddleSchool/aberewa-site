(function(){
"use strict";
const MODE="benedita";
const menu=document.querySelector(".mode-buttons");
if(!menu||typeof playModes==="undefined"||typeof setMode!=="function"||typeof choose!=="function")return;
if(playModes.includes(MODE))return;
const button=document.createElement("button");button.type="button";button.dataset.mode=MODE;button.innerHTML="<b>CAMPAIGN THREE · BENEDITA</b><span>BENEDITA’S LEGACY · 50 STAGES · 70 SECONDS · BEST OF SEVEN</span>";
const campaignTwoButton=menu.querySelector('[data-mode="cinza"]');
if(campaignTwoButton)campaignTwoButton.after(button);else menu.append(button);
const index=playModes.indexOf("cinza");playModes.splice(index<0?playModes.length:index+1,0,MODE);
menuMode=playModes.indexOf(campaignTwo?"cinza":arcadeAutoplay?"watcharcade":mode);
const previousSetRounds=setRounds;
setRounds=function(value=roundLimit){
 if(mode!==MODE)return previousSetRounds(value);
 suddenDeath=false;
 document.querySelectorAll("[data-rounds]").forEach(b=>{b.disabled=true;b.classList.remove("selected");b.setAttribute("aria-pressed","false");});
};
const previousSetMode=setMode;
setMode=function(m){
 previousSetMode(m);
 if(m===MODE){
  document.querySelector("#choose").textContent="ENTER BENEDITA’S LEGACY";
  document.querySelector("#padhelp").textContent="50 stages · first to four wins · 70 seconds per round. Import the offline edition once to load the supplied artwork.";
 }
};
function launch(){location.assign("https://aberewamiddleschool.org/roda-benedita/");}
const previousChoose=choose;
choose=function(){if(mode===MODE){launch();return;}return previousChoose();};
button.onclick=()=>setMode(MODE);
document.querySelector("#choose").onclick=()=>choose();
})();
