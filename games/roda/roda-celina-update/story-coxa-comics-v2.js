'use strict';
let storyTime=0,storyEnding=false,storyPrologue=false,storyReturn='fight',prologueSeen=false;
let comicPage=0;
function paintFamilyPanels(title,place,panels){
 $('#storytitle').textContent=title;$('#storyplace').textContent=place;
 const strip=$('#story .family-comic');
 strip.classList.remove('roda-two-panel','roda-coxa-page','roda-four-panel','roda-portrait-panels');strip.replaceChildren();
 const illustrated=panels.find(panel=>panel.source);
 if(illustrated){
  const image=document.createElement('img');image.className='chapter-art';
  image.src=illustrated.source;image.alt=illustrated.description;strip.append(image);
 }
 const dialogue=document.createElement('div');dialogue.className='chapter-dialogue';
 for(const panel of panels){
  const line=document.createElement('p'),speaker=document.createElement('strong');
  speaker.textContent=panel.speaker+' ';line.append(speaker,panel.speech);dialogue.append(line);
 }
 strip.append(dialogue);
}
// Short two-panel chapters share the established story overlay, input and pause flow.
const COXA_STORY_POINTER='To see Coxa’s full journey against Heather, select COXA MODE from the main menu.';
function paintTwoPanelComic(title,place,panels){
 $('#storytitle').textContent=title;$('#storyplace').textContent=place;
 const strip=$('#story .family-comic');strip.replaceChildren();strip.classList.remove('roda-coxa-page','roda-four-panel','roda-portrait-panels');strip.classList.add('roda-two-panel');
 appendStoryPanels(strip,panels);
}
function appendStoryPanels(strip,panels,loading='eager'){
 for(const [source,caption,alt=caption] of panels){
  const panel=document.createElement('article');panel.className='roda-story-panel';
  const image=document.createElement('img');image.className='roda-story-art';image.src=source;image.alt=alt;image.loading=loading;
  const copy=document.createElement('p');copy.textContent=caption;panel.append(image,copy);strip.append(panel);
 }
}
function openShortChapter(title,place,panels,chapter,opponent,role,destination='fight'){
 storyEnding=false;storyPrologue=false;storyReturn=destination;scene='story';show('story');storyTime=arcadeAutoplay?600:Infinity;
 $('#storychapter').textContent=chapter;paintTwoPanelComic(title,place,panels);
 $('#storyopponent').textContent=opponent;$('#storyrole').textContent=role;
 $('#storyadvance').textContent=destination==='fight'?'A · ENTER THE RODA':'A · CONTINUE';setStoryHint();
}
function openFourPanelChapter(...chapter){
 openShortChapter(...chapter);
 const strip=$('#story .family-comic');
 strip.classList.replace('roda-two-panel','roda-four-panel');
 if(arcadeAutoplay)storyTime=1050;
 $('#story').scrollIntoView({block:'nearest'});
}
// One complete four-panel artwork per chapter. The family key scene remains separate.
const COXA_COMIC_ROOT='../roda-coxa-update/comics/';
const COXA_COMICS=Object.freeze({
 opening:{title:'The novice’s journey',file:'opening-ink.webp',alt:'Four panels: Coxa arrives from Paris, meets Heather, asks for twenty games, and Heather accepts.'},
 training:{title:'Training together',file:'training-ink.webp',alt:'Four panels: Coxa and Heather practice together. Heather teaches Coxa to lower her center and feel the ground. Their rivalry becomes collaboration.'},
 respect:{title:'Beyond the fight',file:'respect-ink.webp',alt:'Four panels: Coxa and Heather exchange compliments after training, share their desire to learn, and discover common ground.'},
 home:{title:'A home to share',file:'home-ink.webp',alt:'Four panels: after twenty games, Heather invites Coxa to move in. They carry boxes to their new home and relax together.'}
});
function openCoxaPage(page,chapter,opponent,role,destination='fight'){
 storyEnding=false;storyPrologue=false;storyReturn=destination;scene='story';show('story');storyTime=arcadeAutoplay?900:Infinity;
 $('#storychapter').textContent=chapter;$('#storytitle').textContent=page.title;$('#storyplace').textContent='Salvador, Bahia · Brasil';
 const strip=$('#story .family-comic');strip.replaceChildren();strip.classList.remove('roda-two-panel','roda-four-panel','roda-portrait-panels');strip.classList.add('roda-coxa-page');
 const art=document.createElement('img');art.className='roda-coxa-comic-art';art.src=page.source || COXA_COMIC_ROOT+page.file;art.alt=page.alt;strip.append(art);
 $('#storyopponent').textContent=opponent;$('#storyrole').textContent=role;
 $('#storyadvance').textContent=destination==='fight'?'A · ENTER THE RODA':destination==='coxa-next'?'A · NEXT BOUT':'A · CONTINUE';setStoryHint();
}
function openCoxaOpening(){
 openCoxaPage(COXA_COMICS.opening,'COXA · FIRST BOUT','NEXT: HEATHER',COXA_STORY_POINTER);
 setStageMusic(activeStage);
}
// One opening, then unique post-bout chapters; the story never depends on the result.
function openCoxaModeStory(){
 if(mode!=='coxa'||!coxaRun||coxaRun.stage!==1||coxaRun.recordedStage===1)return false;
 openCoxaPage(COXA_COMICS.opening,'COXA MODE · BEFORE BOUT 1/20','NEXT: HEATHER','Twenty games · one journey');
 $('#sessionlabel').textContent='COXA MODE · STORY · 1/20';return true;
}
function openCoxaPostBout(){
 if(mode!=='coxa'||!coxaRun||coxaRun.recordedStage!==coxaRun.stage||coxaRun.complete)return false;
 const page=({5:COXA_COMICS.training,10:COXA_COMICS.respect})[coxaRun.stage];if(!page)return false;
 openCoxaPage(page,'COXA MODE · AFTER BOUT '+coxaRun.stage+'/20','NEXT: HEATHER',coxaRun.wins+' W / '+coxaRun.losses+' L','coxa-next');
 $('#sessionlabel').textContent='COXA MODE · STORY · '+coxaRun.stage+'/20';return true;
}
function openCoxaModeEnding(){
 openCoxaPage(COXA_COMICS.home,'COXA MODE · AFTER BOUT 20/20','CHALLENGE COMPLETE',coxaRun.wins+' W / '+coxaRun.losses+' L','coxa-complete');
 $('#sessionlabel').textContent='COXA MODE · EPILOGUE';
}
function setStoryHint(){const hint=$('#storyhint');if(hint)hint.textContent=arcadeAutoplay?'WATCH THE STORY MODE · CONTINUES AUTOMATICALLY · START PAUSES':'TAKE YOUR TIME · A TO CONTINUE · START TO PAUSE'}
function openOpeningComic(destination='menu'){
 if(destination==='menu'){returnToMenu();return;}
 storyReturn='fight';storyPrologue=false;advanceStory();
}
function openHeatherComic(after){
 const mirror=chosen[0]===HEATHER_ID;
 storyEnding=false;storyPrologue=false;storyReturn=after?'heather-result':'fight';
 scene='story';show('story');storyTime=arcadeAutoplay?1080:Infinity;
 const panels=after?[
  {speaker:'HEATHER',speech:'I had another turn ready. Then I saw the opening close.'},
  {speaker:'MESTRE MARÉ',speech:'Yesterday you would have finished the turn anyway. Today you saw the other player change the question. That’s the Angola game we practiced.'},
  {speaker:'HEATHER',speech:'And tomorrow I get to ask the first question? Good. Hand me the berimbau, Mestre. I’ll open up.'}
 ]:[
  {speaker:'HEATHER',speech:mirror?'Same cord, different uniform, my own grin. I know exactly which turn she wants to throw.':'Back in Oakland, I drilled this Cordão de Ouro sequence until I could land it on a dime. Watch the finish, Mestre.'},
  {speaker:'MESTRE MARÉ',speech:'Heather, you’re already planning your second kick. Here in our Angola roda, listen to my berimbau and watch your partner before you choose the first.'},
  {speaker:'HEATHER',speech:'You tell me that every practice.'},{speaker:'MESTRE MARÉ',speech:'And you still have a key to the studio. Come on, Oakland. Play.'}
 ];
 panels[0].source=after?'comic/heather-after.webp':'comic/heather-before.webp';
 panels[0].description=after?'Heather listens to her partner and helps Mestre Maré put away the instruments.':'Heather brings her Oakland sequence into Mestre Maré’s Bahia studio.';
 $('#storychapter').textContent=after?'HEATHER · AFTER THE BOUT':'HEATHER · BEFORE THE BOUT';
 paintFamilyPanels(after?'The second question':'Watch the finish','Oakland–Bahia Exchange · Salvador',panels);
 $('#storyopponent').textContent=mirror?'HEATHER · MIRROR MATCH':'HEATHER';
 $('#storyrole').textContent='Mestre Maré’s studio';$('#storyadvance').textContent=after?'A · CONTINUE':'A · ENTER THE RODA';setStoryHint();
}

function openStory(ending=false){
 if(ending){openComicEnding();return;}
 if(!campaignTwo&&arcadeIndex===0&&chosen[0]===COXA_ID&&chosen[1]===HEATHER_ID)openCoxaOpening();
}
function advanceStory(){
 if(storyReturn==='coxa-next'&&!storyEnding){storyReturn='fight';advanceCoxaAfterStory();return;}
 if(storyReturn==='coxa-complete'&&!storyEnding){storyReturn='fight';showCoxaCompletion();return;}
 if(storyReturn==='heather-result'&&!storyEnding&&!storyPrologue){storyReturn='fight';autoContinue();return}
 if(storyEnding){advanceComicEnding();return}if(storyPrologue){prologueSeen=true;storyPrologue=false;if(storyReturn==='menu'){scene='menu';show('menu');setStageMusic(-1);return}}
 scene='fight';show(null);roundIntro=true;introDuration=round===1?270:120;announceTime=introDuration;announcement=round===1?'ENTER THE RODA':roundLabel();$('#sessionlabel').textContent=(mode==='coxa'?'COXA MODE · STAGE '+coxaRun.stage+'/20':(arcadeAutoplay?'WATCH THE STORY MODE ':'STORY MODE ')+(arcadeIndex+1)+'/'+arcadeOrder.length)+' · '+stageNames[activeStage];setStageMusic(activeStage);
}
function openComicEnding(){if(campaignTwo)cinzaComics.open(true);else returnToMenu();}
function paintComicEnding(){}
function advanceComicEnding(){if(campaignTwo)openArcadeScore();else returnToMenu();}
